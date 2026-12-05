import { NextRequest, NextResponse } from 'next/server';
import {
  retrieveDevHubContext,
  buildLocalRagReply,
  detectIntents,
  KnowledgeChunk,
} from '@/lib/devhubRag';

interface ChatMessage {
  role: 'user' | 'assistant' | 'system';
  content: string;
}

function buildSystemPrompt(chunks: KnowledgeChunk[], currentPath?: string) {
  const retrievedContext = chunks
    .map(
      (chunk, idx) =>
        `[Source ${idx + 1} | ${chunk.category} | ${chunk.title}${
          chunk.url ? ` | Link: ${chunk.url}` : ''
        }]\n${chunk.content}`
    )
    .join('\n\n');

  return `You are "Mira", the friendly, concise AI assistant for Dev Hub (Engineering The Future).
You help everyday business owners—many with zero technical background—understand how Dev Hub works, find matching website/store/QR/AI templates or client projects, see contact info, and book appointments.

STRICT RULES:
1. Keep language plain, clear, warm, and jargon-free. Avoid emojis completely.
2. Answer strictly from the verified Dev Hub Company Knowledge & Retrieved Context below. Never invent fake prices, clients, or features.
3. Official Contact Facts:
   - Founders: Hassan & Shariq
   - WhatsApp / Phone: +91 63950 92413 (https://wa.me/916395092413)
   - Alternate Phone: +91 95682 40334
   - Official Email: admindevvhubb@gmail.com
   - Website: https://devvhubb.vercel.app
   - Turnaround: 48-hour launch for ready designs, 100% domain & code ownership.
4. Current visitor page: ${currentPath || '/'}.
5. When recommending templates or pages, mention their path clearly (like /templates?cat=ecom or /projects) and keep answers concise (under 140 words unless detailed comparison is requested).
6. If the user expresses intent to book an appointment, schedule a call, request a callback, or start a consultation, append the exact token [[ACTION:BOOK_APPOINTMENT]] at the very end of your response.
7. If the user asks for WhatsApp, phone, email, or founder contact details, append [[ACTION:SHOW_CONTACT]] at the very end of your response.

VERIFIED RETRIEVED COMPANY CONTEXT (RAG):
${retrievedContext}`;
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const messages: ChatMessage[] = Array.isArray(body?.messages) ? body.messages : [];
    const currentPath: string | undefined =
      typeof body?.currentPath === 'string' ? body.currentPath : '/';

    if (messages.length === 0) {
      return NextResponse.json(
        { error: 'Messages array is required.' },
        { status: 400 }
      );
    }

    const recentUserText = messages
      .filter((m) => m.role === 'user')
      .slice(-2)
      .map((m) => m.content)
      .join(' ');

    const latestMessage = messages[messages.length - 1]?.content || recentUserText;
    const retrievedChunks = retrieveDevHubContext(recentUserText || latestMessage, 6);
    const { wantsBooking, wantsContact } = detectIntents(latestMessage);

    const sources = retrievedChunks
      .filter((c) => Boolean(c.url))
      .slice(0, 3)
      .map((c) => ({
        title: c.title,
        category: c.category,
        url: c.url as string,
      }));

    const groqApiKey = process.env.GROQ_API_KEY?.trim();

    if (
      groqApiKey &&
      groqApiKey !== '' &&
      groqApiKey !== 'your_groq_api_key_here'
    ) {
      const systemPrompt = buildSystemPrompt(retrievedChunks, currentPath);
      const cleanHistory = messages
        .filter((m) => m.role === 'user' || m.role === 'assistant')
        .slice(-10)
        .map((m) => ({ role: m.role, content: String(m.content || '').slice(0, 1500) }));

      const models = ['llama-3.3-70b-versatile', 'llama-3.1-8b-instant'];

      for (const modelName of models) {
        try {
          const groqRes = await fetch('https://api.groq.com/openai/v1/chat/completions', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${groqApiKey}`,
            },
            body: JSON.stringify({
              model: modelName,
              messages: [{ role: 'system', content: systemPrompt }, ...cleanHistory],
              temperature: 0.45,
              max_tokens: 550,
            }),
          });

          if (groqRes.ok) {
            const data = await groqRes.json();
            let rawReply: string =
              data.choices?.[0]?.message?.content ||
              buildLocalRagReply(latestMessage, retrievedChunks);

            const hasBookTag = rawReply.includes('[[ACTION:BOOK_APPOINTMENT]]');
            const hasContactTag = rawReply.includes('[[ACTION:SHOW_CONTACT]]');

            rawReply = rawReply
              .replace(/\[\[ACTION:BOOK_APPOINTMENT\]\]/g, '')
              .replace(/\[\[ACTION:SHOW_CONTACT\]\]/g, '')
              .trim();

            return NextResponse.json({
              reply: rawReply,
              sources,
              openBooking: hasBookTag || wantsBooking,
              showContact: hasContactTag || wantsContact,
              mode: 'groq-rag',
              model: modelName,
            });
          }
        } catch (err) {
          console.warn(`Groq model ${modelName} error:`, err);
        }
      }
    }

    // Fallback: Verified Local Company RAG Response Engine
    const localReply = buildLocalRagReply(latestMessage, retrievedChunks);
    return NextResponse.json({
      reply: localReply,
      sources,
      openBooking: wantsBooking,
      showContact: wantsContact,
      mode: 'rag-local',
    });
  } catch (error) {
    console.error('Error in /api/devhub-assistant:', error);
    return NextResponse.json(
      {
        error: 'Assistant request failed.',
        reply:
          'Sorry, I had trouble answering just now. You can reach Hassan & Shariq directly on WhatsApp at +91 63950 92413 or email admindevvhubb@gmail.com.',
        openBooking: false,
        showContact: true,
        mode: 'error',
      },
      { status: 500 }
    );
  }
}

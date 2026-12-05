'use client';

import React, { useState } from 'react';
import Link from 'next/link';

interface SimMessage {
  sender: 'user' | 'agent';
  text: string;
  meta?: {
    intent: string;
    source: string;
    latency: string;
    toolCall: string;
  };
}

interface PresetScenario {
  label: string;
  prompt: string;
  reply: string;
  meta: {
    intent: string;
    source: string;
    latency: string;
    toolCall: string;
  };
}

const SCENARIOS: PresetScenario[] = [
  {
    label: 'Order Status',
    prompt: 'Where is order #DH-4821 shipped yesterday?',
    reply:
      'Located order #DH-4821 in Shopify Fulfillment. Currently in transit with Express Courier (expected arrival tomorrow by 5:00 PM). SMS tracking link dispatched.',
    meta: {
      intent: 'ORDER_LOOKUP',
      source: 'Order_Fulfillment_Index',
      latency: '210ms',
      toolCall: 'fetch_tracking(order="#DH-4821")',
    },
  },
  {
    label: 'Book Appointment',
    prompt: 'Do you have consultation slots open this Friday afternoon?',
    reply:
      'Yes, Friday slots are open at 2:00 PM and 4:30 PM. Share your name and phone number and I will lock your calendar invite right away.',
    meta: {
      intent: 'CALENDAR_AVAILABILITY',
      source: 'Booking_Schedule_RAG',
      latency: '185ms',
      toolCall: 'query_calendar(day="Friday", window="PM")',
    },
  },
  {
    label: 'Return Policy',
    prompt: 'What happens if an item arrives damaged?',
    reply:
      'Damaged deliveries qualify for a 100% replacement or refund within 14 days at zero shipping cost. Reply with a quick photo to generate a prepaid pickup.',
    meta: {
      intent: 'POLICY_SEARCH',
      source: 'Return_Policy_PDF_v3',
      latency: '160ms',
      toolCall: 'rag_vector_search("damaged return")',
    },
  },
];

export function OmniAgentAiTemplate() {
  const [messages, setMessages] = useState<SimMessage[]>([
    {
      sender: 'user',
      text: SCENARIOS[0].prompt,
    },
    {
      sender: 'agent',
      text: SCENARIOS[0].reply,
      meta: SCENARIOS[0].meta,
    },
  ]);
  const [input, setInput] = useState('');

  const runScenario = (sc: PresetScenario) => {
    setMessages((prev) => [
      ...prev,
      { sender: 'user', text: sc.prompt },
      { sender: 'agent', text: sc.reply, meta: sc.meta },
    ]);
  };

  const handleCustomSend = (e: React.FormEvent) => {
    e.preventDefault();
    const q = input.trim();
    if (!q) return;
    setMessages((prev) => [
      ...prev,
      { sender: 'user', text: q },
      {
        sender: 'agent',
        text: `Searched your grounded knowledge base for "${q}". Ready to capture lead details or connect you directly with our WhatsApp support desk (+91 63950 92413).`,
        meta: {
          intent: 'KNOWLEDGE_QA',
          source: 'Company_Vector_KB',
          latency: '195ms',
          toolCall: `rag_lookup(query="${q.slice(0, 28)}")`,
        },
      },
    ]);
    setInput('');
  };

  return (
    <div className="min-h-screen bg-[#09090b] text-neutral-100 font-sans selection:bg-white selection:text-black">
      <div className="border-b border-white/10 bg-black text-xs text-neutral-400">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-9 flex items-center justify-between">
          <Link href="/templates" className="hover:text-white transition-colors">
            Back to Dev Hub
          </Link>
          <span className="font-mono text-[11px]">OmniAgent AI Support Platform Demo</span>
          <a href="tel:+916395092413" className="hidden sm:inline font-mono hover:text-white">
            +91 63950 92413
          </a>
        </div>
      </div>

      <header className="sticky top-0 z-40 border-b border-white/10 bg-neutral-950/80 backdrop-blur-xl">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <span translate="no" className="text-lg font-bold text-white">
            OmniAgent
          </span>
          <a
            href={`https://wa.me/916395092413?text=${encodeURIComponent(
              'Hi Dev Hub! I want an AI Support Assistant like OmniAgent for my business.'
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 rounded-xl bg-white hover:bg-neutral-200 text-neutral-950 text-xs font-semibold transition-colors"
          >
            Deploy This Agent
          </a>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Value Breakdown */}
        <div className="lg:col-span-5 space-y-5">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-neutral-400">
            Grounded AI Customer Support
          </p>
          <h1 className="text-2xl sm:text-4xl font-semibold tracking-tight text-white leading-[1.14] text-balance">
            Answer customer questions accurately in under a second.
          </h1>
          <p className="text-sm text-neutral-400 leading-relaxed">
            Built over your verified company manuals, pricing sheets, and booking calendar—so clients never receive generic hallucinated guesses.
          </p>

          <div className="grid grid-cols-2 gap-3 pt-2">
            {[
              { label: 'Auto-Resolution', val: '82%' },
              { label: 'Median Latency', val: '~200ms' },
              { label: 'Channels', val: 'Web + WhatsApp' },
              { label: 'Deployment', val: '48 Hours' },
            ].map((stat) => (
              <div
                key={stat.label}
                className="p-4 rounded-xl bg-white/5 border border-white/10"
              >
                <div className="text-base font-semibold text-white font-mono tabular-nums">
                  {stat.val}
                </div>
                <div className="text-xs text-neutral-400 mt-0.5">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Interactive RAG Simulator */}
        <div className="lg:col-span-7 rounded-2xl bg-white/5 border border-white/15 backdrop-blur-xl overflow-hidden flex flex-col">
          <div className="px-5 py-3.5 border-b border-white/10 flex items-center justify-between text-xs">
            <span className="font-semibold text-white">Live RAG Sandbox</span>
            <span className="font-mono text-[11px] text-neutral-400">Click scenario or type</span>
          </div>

          <div className="p-4 border-b border-white/10 flex flex-wrap gap-2">
            {SCENARIOS.map((sc) => (
              <button
                key={sc.label}
                type="button"
                onClick={() => runScenario(sc)}
                className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white hover:text-neutral-950 text-xs font-medium transition-colors cursor-pointer"
              >
                {sc.label}
              </button>
            ))}
          </div>

          <div className="p-5 space-y-4 max-h-[380px] overflow-y-auto">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`flex flex-col ${m.sender === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[88%] rounded-xl px-4 py-2.5 text-xs leading-relaxed ${
                    m.sender === 'user'
                      ? 'bg-white text-neutral-950 font-medium'
                      : 'bg-neutral-900 border border-white/15 text-neutral-200'
                  }`}
                >
                  {m.text}
                </div>

                {m.meta && (
                  <div className="mt-1.5 p-2.5 rounded-lg bg-black/50 border border-white/10 font-mono text-[10px] text-neutral-400 flex flex-wrap gap-x-4 gap-y-1">
                    <span>intent={m.meta.intent}</span>
                    <span>source={m.meta.source}</span>
                    <span>latency={m.meta.latency}</span>
                  </div>
                )}
              </div>
            ))}
          </div>

          <form
            onSubmit={handleCustomSend}
            className="p-3.5 border-t border-white/10 bg-black/40 flex items-center gap-2"
          >
            <input
              type="text"
              placeholder="Ask OmniAgent a test question…"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="flex-1 px-3.5 py-2 rounded-xl bg-white/5 border border-white/15 text-xs text-white placeholder:text-neutral-500"
            />
            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-white hover:bg-neutral-200 text-neutral-950 text-xs font-semibold cursor-pointer"
            >
              Simulate
            </button>
          </form>
        </div>
      </main>
    </div>
  );
}

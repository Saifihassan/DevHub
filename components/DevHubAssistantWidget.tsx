'use client';

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import ThreeBotMascot, { BotMood } from '@/components/ThreeBotMascot';
import { WhatsAppIcon, XIcon, CheckIcon } from '@/components/icons';

interface RagSource {
  title: string;
  category: string;
  url: string;
}

interface ChatEntry {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  sources?: RagSource[];
  showContact?: boolean;
}

const STARTER_PROMPTS = [
  'How does Dev Hub work?',
  'Show pricing and delivery time',
  'Recommend a store or business layout',
  'Book an appointment',
];

export default function DevHubAssistantWidget() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [mood, setMood] = useState<BotMood>('idle');
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const [messages, setMessages] = useState<ChatEntry[]>([
    {
      id: 'welcome',
      role: 'assistant',
      content:
        'Hi, I am Mira, the AI studio assistant for Dev Hub. Ask me anything about our 48-hour launch workflow, 6 flagship templates, live client projects, pricing, or book an appointment right here.',
      showContact: false,
    },
  ]);

  const [showBookingForm, setShowBookingForm] = useState(false);
  const [bookingSubmitting, setBookingSubmitting] = useState(false);
  const [bookingConfirmed, setBookingConfirmed] = useState(false);
  const [bookingData, setBookingData] = useState({
    name: '',
    phone: '',
    email: '',
    date: '',
    slot: 'Morning (10 AM - 1 PM)',
    service: 'Online Store / E-Commerce',
    notes: '',
  });

  const scrollEndRef = useRef<HTMLDivElement | null>(null);

  const isStudioRoute =
    pathname === '/' || pathname === '/templates' || pathname === '/projects';

  useEffect(() => {
    if (isOpen && scrollEndRef.current) {
      scrollEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, showBookingForm, bookingConfirmed, isOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  if (!isStudioRoute) return null;

  const sendMessage = async (textOverride?: string) => {
    const trimmed = (textOverride ?? input).trim();
    if (!trimmed || isLoading) return;

    const userMsg: ChatEntry = {
      id: `u-${Date.now()}`,
      role: 'user',
      content: trimmed,
    };

    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput('');
    setIsLoading(true);
    setMood('thinking');

    try {
      const res = await fetch('/api/devhub-assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          currentPath: pathname,
          messages: nextHistory.map((m) => ({
            role: m.role,
            content: m.content,
          })),
        }),
      });

      const data = await res.json();

      const assistantMsg: ChatEntry = {
        id: `a-${Date.now()}`,
        role: 'assistant',
        content:
          data?.reply ||
          'Sorry, I could not process that right now. Please message us on WhatsApp at +91 63950 92413.',
        sources: Array.isArray(data?.sources) ? data.sources : [],
        showContact: Boolean(data?.showContact),
      };

      setMessages((prev) => [...prev, assistantMsg]);

      if (data?.openBooking) {
        setShowBookingForm(true);
        setBookingConfirmed(false);
      }

      setMood('speaking');
      setTimeout(() => setMood('idle'), 2600);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          role: 'assistant',
          content:
            'Network hiccup while reaching Mira. You can still book an appointment below or message founders Hassan & Shariq on WhatsApp (+91 63950 92413).',
          showContact: true,
        },
      ]);
      setMood('idle');
    } finally {
      setIsLoading(false);
    }
  };

  const handleBookingSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookingData.name.trim() || !bookingData.phone.trim()) return;

    setBookingSubmitting(true);
    setMood('thinking');

    const bookingSummary = `Appointment Booking Request\nPreferred Date: ${
      bookingData.date || 'Flexible'
    }\nPreferred Time Slot: ${bookingData.slot}\nNotes: ${
      bookingData.notes || 'Requested via Mira AI Chatbot'
    }`;

    try {
      const clientPromise = fetch(
        'https://formsubmit.co/ajax/5cad712093b2a075287e42a8f95b132e',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            _subject: `New Appointment Booked via Mira: ${bookingData.name}`,
            _template: 'table',
            _captcha: 'false',
            Client_Name: bookingData.name,
            Phone_WhatsApp: bookingData.phone,
            Email_Address: bookingData.email || 'Not provided',
            Selected_Solution: bookingData.service,
            Project_Notes: bookingSummary,
            Source_Page: `Mira AI Chatbot (${pathname})`,
            Submitted_At: new Date().toLocaleString(),
          }),
        }
      ).catch((err) => console.error('Booking FormSubmit error:', err));

      const apiPromise = fetch('/api/inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: bookingData.name,
          phone: bookingData.phone,
          email: bookingData.email,
          category: bookingData.service,
          brief: bookingSummary,
          source: `Mira AI Chatbot (${pathname})`,
        }),
      }).catch((err) => console.error('Booking API error:', err));

      await Promise.allSettled([clientPromise, apiPromise]);

      setBookingConfirmed(true);
      setMood('booked');
      setMessages((prev) => [
        ...prev,
        {
          id: `booked-${Date.now()}`,
          role: 'assistant',
          content: `Appointment confirmed for ${bookingData.name}. Your booking details (${
            bookingData.date || 'next available slot'
          }, ${bookingData.slot}) have been sent to admindevvhubb@gmail.com. Founders Hassan & Shariq will contact you on ${bookingData.phone}.`,
          showContact: true,
        },
      ]);
      setTimeout(() => setMood('idle'), 3500);
    } finally {
      setBookingSubmitting(false);
    }
  };

  return (
    <div className="fixed bottom-3 right-3 sm:bottom-6 sm:right-6 z-50 font-sans">
      {/* Monochrome Floating Launcher with Smoked Obsidian 3D Bot Container */}
      {!isOpen && (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          aria-label="Open Mira, Dev Hub AI Assistant"
          className="group flex items-center gap-2.5 sm:gap-3 pl-1.5 pr-4 py-1.5 rounded-full sm:rounded-2xl glass-light hover:border-black/30 transition-[border-color,box-shadow,transform] duration-200 hover:-translate-y-0.5 active:scale-95 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950"
        >
          <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full sm:rounded-xl bg-gradient-to-br from-neutral-900 via-neutral-950 to-black border border-black/15 overflow-hidden flex-shrink-0">
            <ThreeBotMascot variant="launcher" mood="idle" />
          </div>
          <div className="text-left">
            <div className="text-xs font-semibold text-neutral-950">Ask Mira</div>
            <div className="hidden sm:block text-[11px] text-neutral-500">
              AI Guide &amp; Booking
            </div>
          </div>
        </button>
      )}

      {/* Expanded Monochrome Glass Drawer */}
      {isOpen && (
        <section
          role="dialog"
          aria-label="Mira Dev Hub AI Assistant"
          className="fixed inset-x-2 bottom-2 top-12 sm:static sm:w-[410px] sm:h-[min(640px,calc(100vh-3rem))] rounded-2xl bg-white/85 backdrop-blur-2xl border border-black/15 shadow-2xl shadow-black/20 flex flex-col overflow-hidden"
        >
          {/* Header with Obsidian 3D Stage */}
          <div className="px-4 py-3 border-b border-black/10 bg-white/70 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-14 h-12 rounded-xl bg-gradient-to-br from-neutral-900 to-black border border-black/15 overflow-hidden flex-shrink-0">
                <ThreeBotMascot variant="header" mood={mood} />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <h2 className="text-sm font-semibold text-neutral-950 truncate">Mira</h2>
                  <span className="inline-flex items-center px-1.5 py-0.5 rounded bg-neutral-950 text-[10px] font-medium text-white">
                    Online
                  </span>
                </div>
                <p className="text-[11px] text-neutral-500 truncate">
                  Dev Hub AI (Groq + Company RAG)
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1.5 flex-shrink-0">
              <button
                type="button"
                onClick={() => {
                  setShowBookingForm(!showBookingForm);
                  setBookingConfirmed(false);
                }}
                className={`px-2.5 py-1.5 rounded-lg text-[11px] font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 ${
                  showBookingForm
                    ? 'bg-neutral-200 text-neutral-950'
                    : 'bg-neutral-950 hover:bg-neutral-800 text-white'
                }`}
              >
                {showBookingForm ? 'Back to Chat' : 'Book Call'}
              </button>

              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close Mira assistant"
                className="p-1.5 rounded-lg text-neutral-600 hover:text-black hover:bg-black/5 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950"
              >
                <XIcon size={17} aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div
            aria-live="polite"
            className="flex-1 overflow-y-auto p-4 space-y-3.5 bg-[#f4f4f5]/75"
            style={{ overscrollBehavior: 'contain' }}
          >
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${
                  msg.role === 'user' ? 'items-end' : 'items-start'
                }`}
              >
                <div
                  className={`max-w-[88%] rounded-xl px-3.5 py-2.5 text-xs sm:text-[13px] leading-relaxed whitespace-pre-line ${
                    msg.role === 'user'
                      ? 'bg-neutral-950 text-white'
                      : 'bg-white/90 backdrop-blur-md border border-black/10 text-neutral-900 shadow-xs'
                  }`}
                >
                  {msg.content}
                </div>

                {msg.sources && msg.sources.length > 0 && (
                  <div className="mt-1.5 flex flex-wrap gap-1.5 max-w-[90%]">
                    {msg.sources.map((src, i) => {
                      const isExternal = src.url.startsWith('http');
                      return isExternal ? (
                        <a
                          key={`${src.url}-${i}`}
                          href={src.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-2 py-1 rounded-md bg-white/85 border border-black/15 hover:border-black text-[11px] font-medium text-neutral-900 transition-colors"
                        >
                          {src.title}
                        </a>
                      ) : (
                        <Link
                          key={`${src.url}-${i}`}
                          href={src.url}
                          onClick={() => setIsOpen(false)}
                          className="px-2 py-1 rounded-md bg-white/85 border border-black/15 hover:border-black text-[11px] font-medium text-neutral-900 transition-colors"
                        >
                          {src.title}
                        </Link>
                      );
                    })}
                  </div>
                )}

                {msg.showContact && (
                  <div className="mt-2 w-full max-w-[90%] p-3 rounded-xl bg-white/90 backdrop-blur-md border border-black/10 space-y-2 text-xs">
                    <div className="font-semibold text-neutral-950">
                      Dev Hub Direct Contact (Hassan &amp; Shariq)
                    </div>
                    <div className="text-neutral-600 space-y-1 font-mono text-[11px]">
                      <div>WhatsApp / Primary: +91 63950 92413</div>
                      <div>Alternate Phone: +91 95682 40334</div>
                      <div>Email: admindevvhubb@gmail.com</div>
                    </div>
                    <div className="pt-1 flex flex-wrap gap-2">
                      <a
                        href="https://wa.me/916395092413?text=Hi%20Dev%20Hub!%20Mira%20connected%20me%20to%20discuss%20my%20project."
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-neutral-950 hover:bg-neutral-800 text-white text-[11px] font-semibold transition-colors"
                      >
                        <WhatsAppIcon size={13} aria-hidden="true" />
                        <span>Open WhatsApp</span>
                      </a>
                      <a
                        href="tel:+916395092413"
                        className="inline-flex items-center px-3 py-1.5 rounded-lg bg-white border border-black/15 hover:border-black text-neutral-900 text-[11px] font-medium transition-colors"
                      >
                        Call 63950
                      </a>
                      <a
                        href="tel:+919568240334"
                        className="inline-flex items-center px-3 py-1.5 rounded-lg bg-white border border-black/15 hover:border-black text-neutral-900 text-[11px] font-medium transition-colors"
                      >
                        Call 95682
                      </a>
                    </div>
                  </div>
                )}
              </div>
            ))}

            {messages.length === 1 && !showBookingForm && (
              <div className="pt-1 flex flex-wrap gap-1.5">
                {STARTER_PROMPTS.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => {
                      if (prompt === 'Book an appointment') {
                        setShowBookingForm(true);
                        setBookingConfirmed(false);
                      } else {
                        sendMessage(prompt);
                      }
                    }}
                    className="px-2.5 py-1.5 rounded-lg bg-white/85 border border-black/15 hover:border-black text-[11px] font-medium text-neutral-800 hover:text-black transition-colors cursor-pointer"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            )}

            {showBookingForm && (
              <div className="p-4 rounded-xl bg-white/95 backdrop-blur-md border border-black/15 shadow-xs space-y-3">
                {bookingConfirmed ? (
                  <div className="py-3 text-center space-y-2.5">
                    <div className="w-9 h-9 rounded-lg bg-neutral-950 text-white flex items-center justify-center mx-auto">
                      <CheckIcon size={18} aria-hidden="true" />
                    </div>
                    <h3 className="text-xs font-semibold text-neutral-950">
                      Appointment Booked
                    </h3>
                    <p className="text-[11px] text-neutral-600 leading-relaxed">
                      Sent directly to admindevvhubb@gmail.com. Want to confirm immediately?
                    </p>
                    <a
                      href={`https://wa.me/916395092413?text=${encodeURIComponent(
                        `Hi Dev Hub! I booked an appointment via Mira AI.\nName: ${bookingData.name}\nPhone: ${bookingData.phone}\nDate: ${
                          bookingData.date || 'Flexible'
                        } (${bookingData.slot})\nLooking for: ${bookingData.service}`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-neutral-950 hover:bg-neutral-800 text-white text-xs font-semibold transition-colors"
                    >
                      <WhatsAppIcon size={14} aria-hidden="true" />
                      <span>Confirm on WhatsApp</span>
                    </a>
                  </div>
                ) : (
                  <form onSubmit={handleBookingSubmit} className="space-y-2.5">
                    <div className="flex items-center justify-between">
                      <h3 className="text-xs font-semibold text-neutral-950">
                        Book a Free 15-Minute Appointment
                      </h3>
                      <span className="text-[10px] font-mono text-neutral-500">48h Team</span>
                    </div>

                    <div>
                      <label htmlFor="mira-book-name" className="block text-[11px] font-medium text-neutral-700 mb-1">
                        Your Name
                      </label>
                      <input
                        id="mira-book-name"
                        required
                        type="text"
                        placeholder="Rahul Sharma…"
                        value={bookingData.name}
                        onChange={(e) => setBookingData({ ...bookingData, name: e.target.value })}
                        className="w-full px-3 py-2 rounded-lg border border-black/15 text-xs text-neutral-950 bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950"
                      />
                    </div>

                    <div>
                      <label htmlFor="mira-book-phone" className="block text-[11px] font-medium text-neutral-700 mb-1">
                        WhatsApp / Phone Number
                      </label>
                      <input
                        id="mira-book-phone"
                        required
                        type="tel"
                        inputMode="tel"
                        placeholder="+91 98765 43210…"
                        value={bookingData.phone}
                        onChange={(e) => setBookingData({ ...bookingData, phone: e.target.value })}
                        className="w-full px-3 py-2 rounded-lg border border-black/15 text-xs text-neutral-950 bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label htmlFor="mira-book-date" className="block text-[11px] font-medium text-neutral-700 mb-1">
                          Preferred Date
                        </label>
                        <input
                          id="mira-book-date"
                          type="date"
                          value={bookingData.date}
                          onChange={(e) => setBookingData({ ...bookingData, date: e.target.value })}
                          className="w-full px-2.5 py-2 rounded-lg border border-black/15 text-xs text-neutral-950 bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950"
                        />
                      </div>
                      <div>
                        <label htmlFor="mira-book-slot" className="block text-[11px] font-medium text-neutral-700 mb-1">
                          Time Slot
                        </label>
                        <select
                          id="mira-book-slot"
                          value={bookingData.slot}
                          onChange={(e) => setBookingData({ ...bookingData, slot: e.target.value })}
                          style={{ backgroundColor: '#ffffff', color: '#09090b' }}
                          className="w-full px-2 py-2 rounded-lg border border-black/15 text-xs text-neutral-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950"
                        >
                          <option value="Morning (10 AM - 1 PM)">Morning (10-1)</option>
                          <option value="Afternoon (1 PM - 5 PM)">Afternoon (1-5)</option>
                          <option value="Evening (5 PM - 9 PM)">Evening (5-9)</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label htmlFor="mira-book-service" className="block text-[11px] font-medium text-neutral-700 mb-1">
                        What Do You Need?
                      </label>
                      <select
                        id="mira-book-service"
                        value={bookingData.service}
                        onChange={(e) => setBookingData({ ...bookingData, service: e.target.value })}
                        style={{ backgroundColor: '#ffffff', color: '#09090b' }}
                        className="w-full px-2.5 py-2 rounded-lg border border-black/15 text-xs text-neutral-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950"
                      >
                        <option value="Online Store / E-Commerce">Online Store / E-Commerce</option>
                        <option value="Local Business Website">Local Shop, Clinic, Cafe or Salon</option>
                        <option value="QR Menu & Booking Tool">QR Menu &amp; Booking Tool</option>
                        <option value="AI Chatbot & Voice Agent">AI Chatbot / Voice Agent</option>
                        <option value="Custom Software / CRM">Custom Software / CRM</option>
                      </select>
                    </div>

                    <button
                      type="submit"
                      disabled={bookingSubmitting}
                      className="w-full py-2.5 rounded-lg bg-neutral-950 hover:bg-neutral-800 text-white text-xs font-semibold transition-colors cursor-pointer disabled:opacity-60"
                    >
                      {bookingSubmitting ? 'Booking appointment…' : 'Confirm Appointment'}
                    </button>
                  </form>
                )}
              </div>
            )}

            {isLoading && (
              <div className="flex items-start">
                <div className="px-3.5 py-2 rounded-xl bg-white/90 border border-black/10 text-xs text-neutral-500">
                  Mira is typing…
                </div>
              </div>
            )}

            <div ref={scrollEndRef} />
          </div>

          <div className="px-3.5 py-2 bg-white/80 border-t border-black/10 flex items-center justify-between gap-2 text-[11px]">
            <a
              href="https://wa.me/916395092413?text=Hi%20Dev%20Hub!%20I%20want%20to%20discuss%20a%20website%20or%20software%20project."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-semibold text-neutral-950 hover:underline"
            >
              <WhatsAppIcon size={13} aria-hidden="true" />
              <span>WhatsApp (+91 63950 92413)</span>
            </a>
            <a
              href="mailto:admindevvhubb@gmail.com"
              className="font-mono text-neutral-600 hover:text-black truncate"
            >
              admindevvhubb@gmail.com
            </a>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage();
            }}
            className="p-3 border-t border-black/10 bg-white/90 flex items-center gap-2"
          >
            <label htmlFor="mira-chat-input" className="sr-only">
              Ask Mira a question
            </label>
            <input
              id="mira-chat-input"
              name="message"
              type="text"
              autoComplete="off"
              placeholder="Ask Mira about designs, pricing, or booking…"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="flex-1 min-w-0 px-3 py-2 rounded-lg bg-neutral-100/80 border border-black/10 text-xs text-neutral-950 placeholder:text-neutral-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 focus-visible:bg-white transition-colors"
            />
            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              className="px-3.5 py-2 rounded-lg bg-neutral-950 hover:bg-neutral-800 disabled:opacity-45 text-white text-xs font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950"
            >
              Send
            </button>
          </form>
        </section>
      )}
    </div>
  );
}

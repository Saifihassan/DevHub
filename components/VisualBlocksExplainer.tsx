'use client';

import React, { useState } from 'react';
import Link from 'next/link';

interface FlowStage {
  shape: 'square' | 'diamond' | 'circle';
  title: string;
  detail: string;
}

interface SystemDiagramSpec {
  id: string;
  label: string;
  headline: string;
  plainSummary: string;
  href: string;
  linkLabel: string;
  stages: [FlowStage, FlowStage, FlowStage];
}

const SYSTEM_FLOWS: SystemDiagramSpec[] = [
  {
    id: 'store',
    label: 'Online Store',
    headline: 'How customers buy from your online shop',
    plainSummary:
      'Your buyer opens your link on their phone, adds items to their bag, pays cleanly or confirms via WhatsApp, and you get the order right away.',
    href: '/templates?cat=ecom',
    linkLabel: 'See store demos',
    stages: [
      {
        shape: 'square',
        title: '1. Browse Products',
        detail: 'Clear photos, sizes, prices, and mobile categories load cleanly on any phone.',
      },
      {
        shape: 'diamond',
        title: '2. Bag & Checkout',
        detail: 'Customers pick quantity and enter their delivery address in 3 simple fields.',
      },
      {
        shape: 'circle',
        title: '3. Instant Order Alert',
        detail: 'Order confirmation reaches your email and WhatsApp immediately.',
      },
    ],
  },
  {
    id: 'local',
    label: 'Local Business',
    headline: 'How nearby customers find and contact you',
    plainSummary:
      'Designed for clinics, salons, cafes, gyms, and local service owners who want calls and bookings without complicated menus.',
    href: '/templates?cat=local',
    linkLabel: 'See local & dining demos',
    stages: [
      {
        shape: 'square',
        title: '1. Show Trust Clearly',
        detail: 'Visitors see your work, pricing, hours, and Google Maps pin on the first screen.',
      },
      {
        shape: 'diamond',
        title: '2. Quick Service Pick',
        detail: 'Clear service blocks explain what you offer without confusing technical terms.',
      },
      {
        shape: 'circle',
        title: '3. Direct Call or WhatsApp',
        detail: 'One tap starts a phone call, WhatsApp chat, or appointment request.',
      },
    ],
  },
  {
    id: 'qr',
    label: 'QR & Booking',
    headline: 'How table QR menus and bookings work',
    plainSummary:
      'Guests scan a small QR code at your table or desk to view live menus, pick a time slot, or place requests with zero app downloads.',
    href: '/templates?cat=software',
    linkLabel: 'See QR software demo',
    stages: [
      {
        shape: 'square',
        title: '1. Scan Any QR Code',
        detail: 'Opens smoothly inside any mobile camera browser—no app install required.',
      },
      {
        shape: 'diamond',
        title: '2. Pick Slot or Item',
        detail: 'Customers select dishes, appointment times, or services in seconds.',
      },
      {
        shape: 'circle',
        title: '3. Organized Desk Queue',
        detail: 'Your staff sees every request neatly organized with instant updates.',
      },
    ],
  },
  {
    id: 'ai',
    label: 'AI Assistant',
    headline: 'How your 24/7 AI helper answers clients',
    plainSummary:
      'Trained specifically on your business info—so even while you sleep, customers get accurate answers and can book an appointment.',
    href: '/templates?cat=ai',
    linkLabel: 'See AI assistant demo',
    stages: [
      {
        shape: 'square',
        title: '1. Client Asks Anything',
        detail: 'Visitors type questions about pricing, services, or timings in natural language.',
      },
      {
        shape: 'diamond',
        title: '2. Verified Answers',
        detail: 'The AI reads only your company facts so replies stay accurate and on-brand.',
      },
      {
        shape: 'circle',
        title: '3. Books Appointment',
        detail: 'Captures the lead, emails your inbox, and offers one-click WhatsApp follow-up.',
      },
    ],
  },
];

function GeometricShape({
  shape,
  accent = false,
}: {
  shape: 'square' | 'diamond' | 'circle';
  accent?: boolean;
}) {
  if (shape === 'diamond') {
    return (
      <svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true">
        <rect
          x="18"
          y="3"
          width="21"
          height="21"
          rx="4"
          transform="rotate(45 18 3)"
          fill={accent ? '#09090b' : '#ffffff'}
          stroke="#09090b"
          strokeWidth="1.5"
        />
        <circle cx="18" cy="18" r="3.5" fill={accent ? '#ffffff' : '#09090b'} />
      </svg>
    );
  }

  if (shape === 'circle') {
    return (
      <svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true">
        <circle
          cx="18"
          cy="18"
          r="13.5"
          fill="#ffffff"
          stroke="#09090b"
          strokeWidth="1.5"
        />
        <rect x="14" y="14" width="8" height="8" rx="2" fill="#09090b" />
      </svg>
    );
  }

  return (
    <svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true">
      <rect
        x="4"
        y="4"
        width="28"
        height="28"
        rx="7"
        fill="#ffffff"
        stroke="rgba(0,0,0,0.22)"
        strokeWidth="1.5"
      />
      <rect x="11" y="11" width="14" height="14" rx="3" fill="#09090b" />
    </svg>
  );
}

export default function VisualBlocksExplainer() {
  const [selectedFlowId, setSelectedFlowId] = useState<string>('store');
  const activeFlow = SYSTEM_FLOWS.find((f) => f.id === selectedFlowId) || SYSTEM_FLOWS[0];

  return (
    <section className="relative z-10 py-16 sm:py-20 bg-white/40 backdrop-blur-md border-b border-black/10 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div className="max-w-2xl">
            <p className="text-xs font-mono uppercase tracking-[0.14em] text-neutral-500">
              How Every System Works
            </p>
            <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-neutral-950 mt-1 text-balance">
              Visual block breakdown in simple everyday steps
            </h2>
            <p className="text-sm text-neutral-600 mt-1.5 leading-relaxed">
              Select a solution below to see the exact 3-step flow from customer visit to inquiry or order.
            </p>
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1 sm:pb-0 sm:flex-wrap">
            {SYSTEM_FLOWS.map((flow) => {
              const active = flow.id === activeFlow.id;
              return (
                <button
                  key={flow.id}
                  type="button"
                  onClick={() => setSelectedFlowId(flow.id)}
                  className={`flex-shrink-0 px-3.5 py-2 rounded-xl text-xs font-medium transition-all active:scale-95 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 ${
                    active
                      ? 'bg-neutral-950 text-white shadow-sm'
                      : 'bg-white/75 hover:bg-white text-neutral-800 border border-black/10'
                  }`}
                >
                  {flow.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Monochrome Glass Architecture Panel */}
        <div className="rounded-2xl glass-light p-4 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-black/10">
            <div className="min-w-0">
              <h3 className="text-base sm:text-lg font-semibold text-neutral-950">
                {activeFlow.headline}
              </h3>
              <p className="text-xs sm:text-sm text-neutral-600 mt-1 max-w-2xl leading-relaxed">
                {activeFlow.plainSummary}
              </p>
            </div>
            <Link
              href={activeFlow.href}
              className="w-full sm:w-auto text-center flex-shrink-0 inline-flex items-center justify-center px-4 py-2 rounded-xl bg-neutral-950 hover:bg-neutral-800 text-white text-xs font-semibold transition-colors active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950"
            >
              {activeFlow.linkLabel}
            </Link>
          </div>

          <div className="mt-5 sm:mt-6 flex flex-col gap-3 pl-4 border-l-2 border-dashed border-neutral-300 md:pl-0 md:border-l-0 md:grid md:grid-cols-3 md:gap-4">
            {activeFlow.stages.map((stage, idx) => (
              <div
                key={stage.title}
                className="relative p-4 sm:p-5 rounded-xl bg-white/80 backdrop-blur-md border border-black/10 flex flex-row md:flex-col items-start md:justify-between gap-3.5 md:gap-0"
              >
                <div className="flex-shrink-0 md:w-full md:flex md:items-center md:justify-between md:mb-4">
                  <GeometricShape shape={stage.shape} accent={idx === 1} />
                  <span className="hidden md:inline font-mono text-[11px] text-neutral-400 tabular-nums">
                    Stage 0{idx + 1}
                  </span>
                </div>

                <div className="min-w-0">
                  <span className="md:hidden font-mono text-[10px] text-neutral-500 block mb-0.5 tabular-nums">
                    Stage 0{idx + 1}
                  </span>
                  <h4 className="text-sm font-semibold text-neutral-950">{stage.title}</h4>
                  <p className="text-xs text-neutral-600 mt-1 leading-relaxed">{stage.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

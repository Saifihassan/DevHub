'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import ThreeDomainCard from '@/components/ThreeDomainCard';
import { DomainObjectType } from '@/lib/threeObjects';

interface BlockCardSpec {
  index: string;
  type: DomainObjectType;
  title: string;
  plainDesc: string;
  href: string;
  count: string;
  inverted?: boolean;
}

const BUILDING_BLOCKS: BlockCardSpec[] = [
  {
    index: '01',
    type: 'store',
    title: 'Online Stores',
    plainDesc:
      'Sell products with a clear catalog, mobile bag, WhatsApp order alerts, and card or UPI checkout.',
    href: '/templates?cat=ecom',
    count: '2 designs',
    inverted: false,
  },
  {
    index: '02',
    type: 'local',
    title: 'Local Business Websites',
    plainDesc:
      'Help nearby customers find your salon, clinic, restaurant, or shop on Google and contact you directly.',
    href: '/templates?cat=local',
    count: '2 designs',
    inverted: true,
  },
  {
    index: '03',
    type: 'qr',
    title: 'QR Menus & Booking Tools',
    plainDesc:
      'Replace paper menus and manual registers with scannable QR menus and online appointment booking.',
    href: '/templates?cat=software',
    count: '1 tool',
    inverted: false,
  },
  {
    index: '04',
    type: 'ai',
    title: 'AI Customer Assistants',
    plainDesc:
      'Automated chat and voice assistants trained on your exact business details to answer inquiries 24/7.',
    href: '/templates?cat=ai',
    count: '1 system',
    inverted: true,
  },
];

const SIMPLE_STEPS = [
  {
    num: '01',
    title: 'Choose a layout',
    desc: 'Test our 6 curated flagship demos on your phone or laptop to pick a style you like.',
  },
  {
    num: '02',
    title: 'Share your details',
    desc: 'Send your business name, photos, prices, and WhatsApp or contact details.',
  },
  {
    num: '03',
    title: 'Launch in 48 hours',
    desc: 'We connect your domain, configure inquiries, and transfer full ownership to you.',
  },
];

export default function BuildingBlocksSection() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <section
      id="how-we-work"
      className="relative z-10 py-16 sm:py-20 bg-white/35 backdrop-blur-md border-b border-black/10 px-4 sm:px-6 scroll-mt-16"
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 sm:gap-4 mb-6 sm:mb-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-neutral-500">
              What We Build
            </p>
            <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-neutral-950 mt-1 text-balance">
              Four core building blocks for your business
            </h2>
          </div>
          <div className="flex items-center justify-between sm:justify-end gap-4">
            <span className="sm:hidden text-[11px] font-medium text-neutral-500">
              Swipe cards sideways
            </span>
            <Link
              href="/templates"
              className="text-xs font-semibold text-neutral-800 hover:text-black underline-offset-4 hover:underline transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 rounded"
            >
              View all 6 layouts
            </Link>
          </div>
        </div>

        {/* Spaced Black & White Glassmorphism Cards with Sculpted 3D Stages */}
        <div className="flex overflow-x-auto snap-x snap-mandatory gap-4 pb-3 -mx-4 px-4 no-scrollbar sm:mx-0 sm:px-0 sm:pb-0 sm:grid sm:grid-cols-2 lg:grid-cols-4 sm:gap-6">
          {BUILDING_BLOCKS.map((block) => {
            const isHovered = hoveredId === block.index;
            const isDark = block.inverted;
            return (
              <Link
                key={block.index}
                href={block.href}
                onMouseEnter={() => setHoveredId(block.index)}
                onMouseLeave={() => setHoveredId(null)}
                className={`group flex-shrink-0 w-[80vw] max-w-[300px] snap-center sm:w-auto sm:max-w-none rounded-2xl p-4 sm:p-5 flex flex-col justify-between transition-[transform,box-shadow,border-color] duration-200 hover:-translate-y-0.5 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 ${
                  isDark
                    ? 'glass-dark text-white hover:border-white/30'
                    : 'glass-light text-neutral-950 hover:border-black/25'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span
                      className={`px-2.5 py-0.5 rounded-md text-[11px] font-medium tabular-nums ${
                        isDark
                          ? 'bg-white/10 text-white border border-white/15'
                          : 'bg-black/5 text-neutral-800 border border-black/10'
                      }`}
                    >
                      {block.count}
                    </span>
                    <span
                      className={`font-mono text-xs tabular-nums ${
                        isDark ? 'text-neutral-400' : 'text-neutral-500'
                      }`}
                    >
                      {block.index}
                    </span>
                  </div>

                  {/* Sculpted Monochrome 3D Stage */}
                  <div
                    className={`w-full h-36 sm:h-40 rounded-xl border mb-3.5 sm:mb-4 overflow-hidden ${
                      isDark
                        ? 'bg-gradient-to-br from-neutral-900 via-black to-neutral-950 border-white/10'
                        : 'bg-gradient-to-br from-neutral-900 via-neutral-950 to-black border-black/10'
                    }`}
                  >
                    <ThreeDomainCard type={block.type} hovered={isHovered} />
                  </div>

                  <h3 className="text-base font-semibold tracking-tight">{block.title}</h3>
                  <p
                    className={`text-xs sm:text-[13px] mt-1.5 leading-relaxed ${
                      isDark ? 'text-neutral-300' : 'text-neutral-600'
                    }`}
                  >
                    {block.plainDesc}
                  </p>
                </div>

                <div
                  className={`mt-4 sm:mt-5 pt-3 border-t flex items-center justify-between text-xs font-semibold ${
                    isDark ? 'border-white/10 text-white' : 'border-black/10 text-neutral-950'
                  }`}
                >
                  <span className={isDark ? 'text-neutral-400 font-normal' : 'text-neutral-500 font-normal'}>
                    Ready templates
                  </span>
                  <span className="group-hover:underline underline-offset-4">Browse</span>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Spaced Monochrome Glass Step Cards */}
        <div className="mt-6 sm:mt-8 flex overflow-x-auto snap-x snap-mandatory gap-3 pb-2 -mx-4 px-4 no-scrollbar md:mx-0 md:px-0 md:pb-0 md:grid md:grid-cols-3 md:gap-5">
          {SIMPLE_STEPS.map((step) => (
            <div
              key={step.num}
              className="flex-shrink-0 w-[76vw] max-w-[290px] snap-center md:w-auto md:max-w-none p-4 sm:p-6 rounded-2xl glass-light flex items-start gap-3.5 sm:gap-4"
            >
              <span className="font-mono text-xs font-semibold bg-neutral-950 text-white rounded-lg px-2.5 py-1.5 tabular-nums flex-shrink-0">
                {step.num}
              </span>
              <div className="min-w-0">
                <h3 className="text-sm font-semibold text-neutral-950">{step.title}</h3>
                <p className="text-xs text-neutral-600 mt-1 leading-relaxed">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

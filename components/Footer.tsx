'use client';

import React from 'react';
import Link from 'next/link';
import DevHubLogo from '@/components/DevHubLogo';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { WhatsAppIcon } from '@/components/icons';

export default function Footer() {
  const replayIntro = () => {
    window.dispatchEvent(new Event('devhub:replay-intro'));
  };

  return (
    <footer className="relative z-10 bg-black border-t border-white/10 text-zinc-400 text-sm">
      <ScrollReveal>
        {/* Minimal Hairline Guarantee Strip */}
        <div className="border-b border-white/[0.08]">
          <div className="max-w-6xl mx-auto py-8 px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            <div>
              <h3 className="text-sm font-semibold text-white">48-Hour Delivery</h3>
              <p className="text-xs text-zinc-400 mt-1.5 leading-relaxed">
                From architecture selection to live custom domain in 48 hours.
              </p>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-white">100% Ownership</h3>
              <p className="text-xs text-zinc-400 mt-1.5 leading-relaxed">
                Complete repository, DNS records, and payment credentials transferred to you.
              </p>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-white">Direct Engineering Desk</h3>
              <p className="text-xs text-zinc-400 mt-1.5 leading-relaxed tabular-nums">
                Reach engineering directly on <span className="text-white">+91 63950 92413</span>.
              </p>
            </div>
          </div>
        </div>

        {/* Links */}
        <div className="max-w-6xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-5 space-y-4">
              <DevHubLogo size="md" withTagline={true} />
              <p className="text-xs text-zinc-400 leading-relaxed max-w-sm">
                Minimalist digital engineering studio shipping storefronts, local platforms, QR software, and AI assistants.
              </p>
              <div className="pt-1 flex flex-wrap items-center gap-3">
                <a
                  href="https://wa.me/916395092413?text=Hi%20DEVHUB!%20I%20want%20to%20inquire%20about%20a%20project."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/20 bg-white text-black text-xs font-semibold hover:bg-zinc-200 transition-colors"
                >
                  <WhatsAppIcon size={14} />
                  <span>WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={replayIntro}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/15 bg-black text-zinc-300 hover:text-white hover:border-white/40 text-xs font-medium transition-colors cursor-pointer"
                >
                  <span>Replay Intro</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-2 space-y-3">
              <h4 className="text-xs font-semibold text-white">Capabilities</h4>
              <ul className="space-y-2.5 text-xs">
                <li>
                  <Link href="/#home-capabilities" className="hover:text-white transition-colors">
                    E-Commerce
                  </Link>
                </li>
                <li>
                  <Link href="/#home-capabilities" className="hover:text-white transition-colors">
                    Local Business
                  </Link>
                </li>
                <li>
                  <Link href="/#home-capabilities" className="hover:text-white transition-colors">
                    QR &amp; Booking
                  </Link>
                </li>
                <li>
                  <Link href="/#home-capabilities" className="hover:text-white transition-colors">
                    AI &amp; Voice
                  </Link>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-2 space-y-3">
              <h4 className="text-xs font-semibold text-white">Studio</h4>
              <ul className="space-y-2.5 text-xs">
                <li>
                  <Link href="/" className="hover:text-white transition-colors">
                    Studio
                  </Link>
                </li>
                <li>
                  <Link href="/projects" className="text-white hover:underline transition-colors">
                    Our Work
                  </Link>
                </li>
                <li>
                  <Link href="/#agency-consultation" className="hover:text-white transition-colors">
                    Consultation
                  </Link>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-3 space-y-3">
              <h4 className="text-xs font-semibold text-white">Contact</h4>
              <ul className="space-y-2.5 text-xs">
                <li>
                  <a href="tel:+916395092413" className="text-zinc-300 hover:text-white transition-colors tabular-nums">
                    +91 63950 92413
                  </a>
                </li>
                <li>
                  <a href="mailto:admindevvhubb@gmail.com" className="text-zinc-300 hover:text-white transition-colors">
                    admindevvhubb@gmail.com
                  </a>
                </li>
                <li className="text-xs text-zinc-500">Mon – Sun · 24/7</li>
                <li className="text-xs text-zinc-500">48-Hour Turnaround</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="border-t border-white/[0.08] py-5">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-zinc-500">
            <p>© 2026 DEVHUB. All rights reserved.</p>
            <p className="text-[11px] tracking-wide uppercase">DEVHUB Studio</p>
          </div>
        </div>
      </ScrollReveal>
    </footer>
  );
}

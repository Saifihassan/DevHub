'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import DevHubLogo from '@/components/DevHubLogo';
import ThreeHeroAssembly from '@/components/ThreeHeroAssembly';
import { WhatsAppIcon, MenuIcon, XIcon } from '@/components/icons';

interface HeroPortalSectionProps {
  onOpenConsultation?: () => void;
}

export default function HeroPortalSection({ onOpenConsultation }: HeroPortalSectionProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative w-full bg-transparent text-neutral-950 border-b border-black/10">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-neutral-950 focus:text-white focus:text-xs focus:font-semibold"
      >
        Skip to main content
      </a>

      {/* Frosted Glass Navigation Bar */}
      <header className="relative z-30 border-b border-black/10 bg-white/65 backdrop-blur-2xl">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <DevHubLogo size="sm" withTagline={true} tone="light" />

          <nav aria-label="Main navigation" className="hidden md:flex items-center gap-1">
            <Link
              href="/templates"
              className="px-3.5 py-2 rounded-lg text-[13px] font-medium text-neutral-600 hover:text-neutral-950 hover:bg-black/5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950"
            >
              Ready Designs
            </Link>
            <Link
              href="/projects"
              className="px-3.5 py-2 rounded-lg text-[13px] font-medium text-neutral-600 hover:text-neutral-950 hover:bg-black/5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950"
            >
              Client Work
            </Link>
            <button
              type="button"
              onClick={() => {
                if (onOpenConsultation) {
                  onOpenConsultation();
                } else {
                  scrollToSection('agency-consultation');
                }
              }}
              className="px-3.5 py-2 rounded-lg text-[13px] font-medium text-neutral-600 hover:text-neutral-950 hover:bg-black/5 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950"
            >
              Book a Call
            </button>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href="https://wa.me/916395092413?text=Hi%20Dev%20Hub%2C%20I%20would%20like%20to%20build%20a%20website%20or%20software%20for%20my%20business."
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-white/80 hover:bg-white border border-black/15 text-neutral-900 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950"
            >
              <WhatsAppIcon size={14} aria-hidden="true" />
              <span>WhatsApp</span>
            </a>

            <Link
              href="/templates"
              className="hidden sm:inline-flex items-center px-4 py-2 rounded-lg bg-neutral-950 hover:bg-neutral-800 text-white text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 focus-visible:ring-offset-2"
            >
              Browse Designs
            </Link>

            <button
              type="button"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              className="p-2 md:hidden rounded-xl bg-white/80 backdrop-blur-md border border-black/15 text-neutral-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950"
            >
              {menuOpen ? (
                <XIcon size={19} aria-hidden="true" />
              ) : (
                <MenuIcon size={19} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Monochrome Glass Mobile Grid Drawer */}
      {menuOpen && (
        <div
          className="md:hidden relative z-40 border-b border-black/10 bg-white/85 backdrop-blur-2xl px-4 py-4 shadow-xl"
          style={{ overscrollBehavior: 'contain' }}
        >
          <nav aria-label="Mobile menu" className="grid grid-cols-2 gap-2">
            <Link
              href="/templates"
              onClick={() => setMenuOpen(false)}
              className="p-3 rounded-xl glass-light text-xs font-semibold text-neutral-950 active:scale-95 transition-transform"
            >
              <span className="block text-[10px] font-mono text-neutral-500">6 CURATED</span>
              <span className="block mt-0.5">Ready Designs</span>
            </Link>
            <Link
              href="/projects"
              onClick={() => setMenuOpen(false)}
              className="p-3 rounded-xl glass-light text-xs font-semibold text-neutral-950 active:scale-95 transition-transform"
            >
              <span className="block text-[10px] font-mono text-neutral-500">5 LIVE</span>
              <span className="block mt-0.5">Client Work</span>
            </Link>
            <button
              type="button"
              onClick={() => scrollToSection('agency-consultation')}
              className="p-3 rounded-xl glass-dark text-white text-xs font-semibold text-left active:scale-95 transition-transform"
            >
              <span className="block text-[10px] font-mono text-neutral-400">FREE QUOTE</span>
              <span className="block mt-0.5">Book a Call</span>
            </button>
            <a
              href="https://wa.me/916395092413?text=Hi%20Dev%20Hub%2C%20I%20would%20like%20to%20inquire."
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-xl glass-light text-neutral-950 text-xs font-semibold flex flex-col justify-between active:scale-95 transition-transform"
            >
              <span className="flex items-center gap-1 text-[10px] font-mono text-neutral-500">
                <WhatsAppIcon size={12} aria-hidden="true" />
                <span>INSTANT</span>
              </span>
              <span className="block mt-0.5">WhatsApp Us</span>
            </a>
          </nav>
        </div>
      )}

      {/* Split Glassmorphic Hero over Live Kinetic Three.js Scene */}
      <div className="relative z-20 max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-16 lg:py-22">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-12 items-center">
          {/* Left Copy Frosted Glass Panel */}
          <div className="lg:col-span-7 space-y-4 sm:space-y-5 glass-light p-5 sm:p-8 rounded-2xl">
            <p className="text-[11px] sm:text-xs font-mono uppercase tracking-[0.16em] text-neutral-500">
              Web Design &amp; Business Software Studio
            </p>

            <h1 className="text-2xl sm:text-3xl lg:text-[40px] font-semibold tracking-[-0.025em] text-neutral-950 leading-[1.16] text-balance">
              Simple websites, online stores, and business tools launched in 48 hours.
            </h1>

            <p className="text-[13px] sm:text-[15px] text-neutral-600 max-w-xl leading-relaxed">
              No confusing technical jargon. Pick a ready-made layout or describe what your business does, and we build, launch, and hand over complete ownership.
            </p>

            {/* Mobile Monochrome Quick Category Chips */}
            <div className="flex sm:hidden items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
              {[
                { label: 'Online Stores', href: '/templates?cat=ecom', dark: true },
                { label: 'Local Shops', href: '/templates?cat=local', dark: false },
                { label: 'QR & Booking', href: '/templates?cat=software', dark: false },
                { label: 'AI Helpers', href: '/templates?cat=ai', dark: false },
              ].map((chip) => (
                <Link
                  key={chip.label}
                  href={chip.href}
                  className={`flex-shrink-0 px-3 py-1.5 rounded-full text-[11px] font-medium active:scale-95 transition-transform ${
                    chip.dark
                      ? 'bg-neutral-950 text-white'
                      : 'bg-white/85 border border-black/10 text-neutral-900'
                  }`}
                >
                  {chip.label}
                </Link>
              ))}
            </div>

            <div className="pt-1 sm:pt-2 grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5 sm:gap-3">
              <Link
                href="/templates"
                className="px-3.5 sm:px-5 py-2.5 sm:py-3 rounded-xl bg-neutral-950 hover:bg-neutral-800 text-white text-xs sm:text-sm font-semibold text-center transition-colors active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 focus-visible:ring-offset-2"
              >
                Explore 6 Designs
              </Link>

              <button
                type="button"
                onClick={() => scrollToSection('how-we-work')}
                className="px-3.5 sm:px-5 py-2.5 sm:py-3 rounded-xl bg-white/85 hover:bg-white border border-black/15 text-neutral-900 text-xs sm:text-sm font-medium transition-colors cursor-pointer active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 focus-visible:ring-offset-2"
              >
                How It Works
              </button>
            </div>

            <div className="pt-3 sm:pt-4 border-t border-black/10 flex flex-wrap items-center gap-x-4 sm:gap-x-5 gap-y-1.5 text-[11px] sm:text-xs text-neutral-600">
              <span>Founded by Hassan &amp; Shariq</span>
              <a
                href="tel:+916395092413"
                className="font-mono text-neutral-900 underline-offset-4 hover:underline"
              >
                +91 63950 92413
              </a>
              <a
                href="tel:+919568240334"
                className="font-mono text-neutral-900 underline-offset-4 hover:underline"
              >
                +91 95682 40334
              </a>
              <a
                href="mailto:admindevvhubb@gmail.com"
                className="hidden sm:inline font-mono text-neutral-900 underline-offset-4 hover:underline"
              >
                admindevvhubb@gmail.com
              </a>
            </div>
          </div>

          {/* Right Interactive Three.js 3D Object Showcase */}
          <div className="lg:col-span-5 flex lg:justify-end">
            <ThreeHeroAssembly />
          </div>
        </div>
      </div>
    </section>
  );
}

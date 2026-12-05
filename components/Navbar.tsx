'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import DevHubLogo from '@/components/DevHubLogo';
import { MenuIcon, XIcon, WhatsAppIcon } from '@/components/icons';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const navLinkClass = (isActive: boolean) =>
    `px-3.5 py-2 rounded-lg text-[13px] font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 ${
      isActive
        ? 'bg-neutral-950 text-white'
        : 'text-neutral-600 hover:text-neutral-950 hover:bg-black/5'
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-black/10 bg-white/70 backdrop-blur-2xl">
      {/* Slim Contact Utility Strip */}
      <div className="border-b border-black/8 bg-white/55 text-xs text-neutral-600">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-9 flex items-center justify-between gap-4">
          <span className="truncate text-[12px] text-neutral-500">
            48-hour delivery, full domain and source ownership
          </span>

          <div className="flex items-center gap-3.5 text-[12px] flex-shrink-0">
            <a
              href="tel:+916395092413"
              className="hidden sm:inline font-mono text-neutral-700 hover:text-black transition-colors rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950"
            >
              +91 63950 92413
            </a>
            <a
              href="tel:+919568240334"
              className="hidden lg:inline font-mono text-neutral-700 hover:text-black transition-colors rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950"
            >
              +91 95682 40334
            </a>
            <a
              href="mailto:admindevvhubb@gmail.com"
              className="hidden md:inline font-mono text-neutral-700 hover:text-black transition-colors rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950"
            >
              admindevvhubb@gmail.com
            </a>
            <a
              href="https://wa.me/916395092413?text=Hi%20Dev%20Hub%2C%20I%20would%20like%20to%20discuss%20a%20website%20or%20software%20project."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-medium text-neutral-900 hover:underline transition-colors rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950"
            >
              <WhatsAppIcon size={13} aria-hidden="true" />
              <span>WhatsApp Desk</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Bar */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          <div className="flex-shrink-0">
            <DevHubLogo size="sm" withTagline={true} tone="light" />
          </div>

          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-1.5">
            <Link href="/" className={navLinkClass(pathname === '/')}>
              Home
            </Link>
            <Link href="/templates" className={navLinkClass(pathname === '/templates')}>
              Ready Designs
            </Link>
            <Link href="/projects" className={navLinkClass(pathname === '/projects')}>
              Client Work
            </Link>
            <Link href="/#agency-consultation" className={navLinkClass(false)}>
              Book a Call
            </Link>
          </nav>

          <div className="flex items-center gap-2.5">
            <Link
              href="/templates"
              className="hidden sm:inline-flex items-center px-4 py-2 rounded-lg text-[13px] font-semibold bg-neutral-950 hover:bg-neutral-800 text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 focus-visible:ring-offset-2"
            >
              Browse Designs
            </Link>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
              className="p-2 md:hidden rounded-xl bg-white/80 border border-black/15 text-neutral-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950"
            >
              {mobileMenuOpen ? (
                <XIcon size={19} aria-hidden="true" />
              ) : (
                <MenuIcon size={19} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Monochrome Glass Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          className="md:hidden border-t border-black/10 bg-white/85 backdrop-blur-2xl px-4 py-4 shadow-xl"
          style={{ overscrollBehavior: 'contain' }}
        >
          <nav aria-label="Mobile navigation" className="grid grid-cols-2 gap-2">
            <Link
              href="/"
              onClick={() => setMobileMenuOpen(false)}
              className="p-3 rounded-xl glass-light text-xs font-semibold text-neutral-950 active:scale-95 transition-transform"
            >
              <span className="block text-[10px] font-mono text-neutral-500">STUDIO</span>
              <span className="block mt-0.5">Home</span>
            </Link>
            <Link
              href="/templates"
              onClick={() => setMobileMenuOpen(false)}
              className="p-3 rounded-xl glass-light text-xs font-semibold text-neutral-950 active:scale-95 transition-transform"
            >
              <span className="block text-[10px] font-mono text-neutral-500">6 CURATED</span>
              <span className="block mt-0.5">Ready Designs</span>
            </Link>
            <Link
              href="/projects"
              onClick={() => setMobileMenuOpen(false)}
              className="p-3 rounded-xl glass-light text-xs font-semibold text-neutral-950 active:scale-95 transition-transform"
            >
              <span className="block text-[10px] font-mono text-neutral-500">5 LIVE</span>
              <span className="block mt-0.5">Client Work</span>
            </Link>
            <Link
              href="/#agency-consultation"
              onClick={() => setMobileMenuOpen(false)}
              className="p-3 rounded-xl glass-dark text-white text-xs font-semibold active:scale-95 transition-transform"
            >
              <span className="block text-[10px] font-mono text-neutral-400">48H LAUNCH</span>
              <span className="block mt-0.5">Book a Call</span>
            </Link>
          </nav>

          <div className="mt-3 pt-3 border-t border-black/10 flex items-center justify-between gap-2 text-xs">
            <div className="flex flex-col gap-0.5 font-mono text-neutral-800">
              <a href="tel:+916395092413">+91 63950 92413</a>
              <a href="tel:+919568240334">+91 95682 40334</a>
            </div>
            <a
              href="https://wa.me/916395092413?text=Hi%20Dev%20Hub%2C%20I%20would%20like%20to%20discuss%20a%20project."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-neutral-950 text-white font-semibold text-xs active:scale-95 transition-transform"
            >
              <WhatsAppIcon size={14} aria-hidden="true" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

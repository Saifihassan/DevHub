'use client';

import React from 'react';
import Link from 'next/link';
import DevHubLogo from '@/components/DevHubLogo';
import { WhatsAppIcon } from '@/components/icons';

export default function Footer() {
  return (
    <footer className="bg-white/75 backdrop-blur-2xl border-t border-black/10 text-neutral-600 text-sm">
      {/* Structured Promise Band */}
      <div className="border-b border-black/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-black/10">
          <div className="py-7 md:pr-8">
            <h3 className="text-sm font-semibold text-neutral-950">Ready in 48 Hours</h3>
            <p className="text-xs text-neutral-600 mt-1.5 leading-relaxed">
              Choose a design you like, share your business info, and launch on your custom domain in 2 days.
            </p>
          </div>
          <div className="py-7 md:px-8">
            <h3 className="text-sm font-semibold text-neutral-950">Full Code &amp; Domain Ownership</h3>
            <p className="text-xs text-neutral-600 mt-1.5 leading-relaxed">
              Zero platform lock-in. You keep complete ownership of your source code, domain name, and accounts.
            </p>
          </div>
          <div className="py-7 md:pl-8">
            <h3 className="text-sm font-semibold text-neutral-950">Direct Founder Support</h3>
            <p className="text-xs text-neutral-600 mt-1.5 leading-relaxed">
              Reach Hassan &amp; Shariq directly on WhatsApp or call{' '}
              <span className="font-mono font-medium text-neutral-950">+91 63950 92413</span> /{' '}
              <span className="font-mono font-medium text-neutral-950">+91 95682 40334</span> before and after launch.
            </p>
          </div>
        </div>
      </div>

      {/* Directory Grid */}
      <div className="max-w-6xl mx-auto py-10 sm:py-12 px-4 sm:px-6">
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-8 sm:gap-10">
          <div className="col-span-2 space-y-4">
            <DevHubLogo size="sm" withTagline={true} tone="light" />
            <p className="text-xs text-neutral-600 leading-relaxed max-w-sm">
              Dev Hub builds straightforward websites, online stores, QR booking systems, and custom AI assistants for growing businesses.
            </p>
            <div className="pt-1">
              <a
                href="https://wa.me/916395092413?text=Hi%20Dev%20Hub!%20I%20would%20like%20to%20inquire%20about%20a%20project."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-neutral-950 hover:bg-neutral-800 text-white text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950"
              >
                <WhatsAppIcon size={14} aria-hidden="true" />
                <span>Chat on WhatsApp (+91 63950 92413)</span>
              </a>
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-neutral-950">
              Solutions
            </h4>
            <ul className="space-y-2 text-xs text-neutral-600">
              <li>
                <Link href="/templates?cat=ecom" className="hover:text-black transition-colors">
                  Online Stores
                </Link>
              </li>
              <li>
                <Link href="/templates?cat=local" className="hover:text-black transition-colors">
                  Local Business Sites
                </Link>
              </li>
              <li>
                <Link href="/templates?cat=software" className="hover:text-black transition-colors">
                  QR Menus &amp; Booking
                </Link>
              </li>
              <li>
                <Link href="/templates?cat=ai" className="hover:text-black transition-colors">
                  AI Chat &amp; Voice Bots
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-neutral-950">
              Studio
            </h4>
            <ul className="space-y-2 text-xs text-neutral-600">
              <li>
                <Link href="/" className="hover:text-black transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/templates" className="hover:text-black transition-colors font-medium text-neutral-950">
                  6 Ready Designs
                </Link>
              </li>
              <li>
                <Link href="/projects" className="hover:text-black transition-colors">
                  Client Work
                </Link>
              </li>
              <li>
                <Link href="/#agency-consultation" className="hover:text-black transition-colors">
                  Request a Quote
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-neutral-950">
              Contact
            </h4>
            <ul className="space-y-2 text-xs text-neutral-600">
              <li>
                <a href="tel:+916395092413" className="hover:text-black transition-colors font-mono font-medium text-neutral-900">
                  +91 63950 92413
                </a>
              </li>
              <li>
                <a href="tel:+919568240334" className="hover:text-black transition-colors font-mono font-medium text-neutral-900">
                  +91 95682 40334
                </a>
              </li>
              <li>
                <a href="mailto:admindevvhubb@gmail.com" className="hover:text-black transition-colors font-mono">
                  admindevvhubb@gmail.com
                </a>
              </li>
              <li>Daily availability</li>
              <li>48-hour standard turnaround</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Legal Line */}
      <div className="border-t border-black/10 bg-white/50 py-5">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-neutral-500">
          <p>© 2026 Dev Hub. Founded by Hassan &amp; Shariq.</p>
          <span translate="no" className="font-mono text-neutral-700">
            devvhubb.vercel.app
          </span>
        </div>
      </div>
    </footer>
  );
}

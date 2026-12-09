'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import DevHubLogo from '@/components/DevHubLogo';
import { MenuIcon, XIcon } from '@/components/icons';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const navItems: Array<{ href: string; label: string; active: boolean; count?: string }> = [
    { href: '/', label: 'Studio', active: pathname === '/' },
    { href: '/projects', label: 'Our Work', active: pathname === '/projects' },
    { href: '/#agency-consultation', label: 'Contact', active: false },
  ];

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 border-b ${
        scrolled
          ? 'bg-black/35 backdrop-blur-md border-white/[0.08]'
          : 'bg-transparent border-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-18 gap-4">
          {/* Pixel-Modular DEVHUB Logo */}
          <DevHubLogo size="md" withTagline={false} />

          {/* Minimal Centered Navigation Links (matching editorial reference) */}
          <nav aria-label="Primary" className="hidden lg:flex items-center gap-7">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`group relative py-1 text-xs sm:text-[13px] transition-colors ${
                  item.active
                    ? 'text-white font-medium'
                    : 'text-white/65 hover:text-white'
                }`}
              >
                <span>{item.label}</span>
                <span
                  className={`absolute left-0 -bottom-0.5 h-px w-full bg-white transition-transform duration-300 origin-left ${
                    item.active ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                />
              </Link>
            ))}
          </nav>

          {/* Right Action */}
          <div className="flex items-center gap-3">
            <Link
              href="/#agency-consultation"
              className="hidden md:inline-flex items-center justify-center px-4 py-2 rounded-lg bg-black/75 border border-white/15 hover:border-white/45 hover:bg-black text-white text-xs font-medium transition-colors"
            >
              Get Started
            </Link>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="p-2 lg:hidden rounded-xl border border-white/15 bg-black text-white hover:border-white/40 transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <XIcon size={19} /> : <MenuIcon size={19} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-white/10 bg-black/98 backdrop-blur-2xl px-4 sm:px-6 pt-4 pb-7 animate-fadeIn">
          <nav aria-label="Mobile" className="flex flex-col gap-1.5">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                  item.active
                    ? 'bg-white/10 text-white border border-white/20'
                    : 'text-zinc-400 hover:text-white hover:bg-white/[0.04]'
                }`}
              >
                <span>{item.label}</span>
                {item.count && (
                  <span className="text-xs px-2 py-0.5 rounded-md bg-white/10 text-white tabular-nums">
                    {item.count}
                  </span>
                )}
              </Link>
            ))}

            <div className="mt-3 pt-3 border-t border-white/10 flex flex-col gap-2.5">
              <div className="flex items-center justify-between text-xs text-zinc-400 px-1">
                <a href="tel:+916395092413" className="hover:text-white transition-colors tabular-nums">
                  +91 63950 92413
                </a>
                <a href="mailto:admindevvhubb@gmail.com" className="hover:text-white transition-colors">
                  admindevvhubb@gmail.com
                </a>
              </div>
              <a
                href="https://wa.me/916395092413?text=Hi%20DEVHUB!%20I%20want%20to%20build%20a%20platform."
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white text-black text-sm font-semibold"
              >
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Particles from '@/components/Particles';
import { NoiseTexture } from '@/components/ui/NoiseTexture';

const FLUTES = Array.from({ length: 18 }, (_, i) => i);

export default function HeroPortalSection() {
  const [revealed, setRevealed] = useState(false);
  const spotlightRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) {
      queueMicrotask(() => setRevealed(true));
      return;
    }

    const checkAndReveal = () => {
      if (!document.documentElement.classList.contains('devhub-intro-active')) {
        setRevealed(true);
      }
    };

    const raf = requestAnimationFrame(checkAndReveal);
    const onIntroDone = () => {
      setTimeout(() => setRevealed(true), 60);
    };
    const onIntroStart = () => {
      setRevealed(false);
    };

    window.addEventListener('devhub:intro-done', onIntroDone);
    window.addEventListener('devhub:intro-start', onIntroStart);

    // Subtle horizontal drift of overhead spotlight following pointer
    let targetX = 0;
    let currentX = 0;
    let lightRaf = 0;

    const updateSpotlight = () => {
      currentX += (targetX - currentX) * 0.06;
      if (spotlightRef.current) {
        spotlightRef.current.style.transform = `translate3d(${currentX.toFixed(2)}px, 0, 0)`;
      }
      if (Math.abs(targetX - currentX) > 0.1) {
        lightRaf = requestAnimationFrame(updateSpotlight);
      } else {
        lightRaf = 0;
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      const nx = e.clientX / Math.max(1, window.innerWidth) - 0.5;
      targetX = nx * 42;
      if (!lightRaf) lightRaf = requestAnimationFrame(updateSpotlight);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      if (lightRaf) cancelAnimationFrame(lightRaf);
      window.removeEventListener('devhub:intro-done', onIntroDone);
      window.removeEventListener('devhub:intro-start', onIntroStart);
      window.removeEventListener('pointermove', onPointerMove);
    };
  }, []);

  const scrollPastHero = () => {
    const el = document.getElementById('home-metrics') || document.getElementById('home-capabilities');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-[100dvh] w-full flex flex-col justify-between overflow-hidden border-b border-white/10 bg-[#000000]">
      {/* Layer 1: Overhead Architectural Spotlight + Vertical Fluted Glass Panels */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden transition-opacity duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)]"
        style={{ opacity: revealed ? 1 : 0.15 }}
      >
        {/* Overhead soft monochrome light source */}
        <div
          ref={spotlightRef}
          className="absolute -top-[18%] -left-[12%] right-[-12%] h-[86%] will-change-transform"
          style={{
            background:
              'radial-gradient(ellipse 56% 64% at 50% 8%, rgba(255,255,255,0.34) 0%, rgba(255,255,255,0.16) 36%, rgba(255,255,255,0.04) 64%, rgba(0,0,0,0) 90%)',
          }}
        />

        {/* Pleated / Fluted Glass Vertical Columns */}
        <div
          className="absolute inset-0 grid grid-cols-10 sm:grid-cols-[repeat(14,minmax(0,1fr))] lg:grid-cols-[repeat(18,minmax(0,1fr))]"
          style={{
            WebkitMaskImage:
              'linear-gradient(180deg, rgba(0,0,0,1) 0%, rgba(0,0,0,0.88) 46%, rgba(0,0,0,0.22) 72%, rgba(0,0,0,0) 90%)',
            maskImage:
              'linear-gradient(180deg, rgba(0,0,0,1) 0%, rgba(0,0,0,0.88) 46%, rgba(0,0,0,0.22) 72%, rgba(0,0,0,0) 90%)',
          }}
        >
          {FLUTES.map((idx) => (
            <div
              key={idx}
              className={`h-full border-r border-white/[0.035] ${
                idx < 10 ? '' : idx < 14 ? 'hidden sm:block' : 'hidden lg:block'
              }`}
              style={{
                background:
                  'linear-gradient(90deg, rgba(255,255,255,0.11) 0%, rgba(255,255,255,0.02) 26%, rgba(0,0,0,0.58) 92%, rgba(255,255,255,0.05) 100%)',
              }}
            />
          ))}
        </div>

        {/* Outer vignette framing the illuminated center */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 75% 78% at 52% 22%, transparent 32%, rgba(0,0,0,0.68) 76%, #000000 100%)',
          }}
        />
      </div>

      {/* Layer 2: Subtle React Bits WebGL2 Monochrome Particles */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] mix-blend-screen transition-opacity duration-1000"
        style={{ opacity: revealed ? 0.42 : 0 }}
      >
        <Particles
          particleColors={['#ffffff']}
          particleCount={140}
          particleSpread={10}
          speed={0.07}
          particleBaseSize={72}
          glow={0.35}
          twinkle={0.28}
          moveParticlesOnHover
          hoverEffect="parallax"
          clickBurst={false}
          className="h-full w-full"
        />
      </div>

      {/* Layer 3: Chiaroscuro Rim-Lit Center Profile Silhouette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] flex justify-center overflow-hidden transition-all duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)]"
        style={{
          opacity: revealed ? 1 : 0,
          transform: revealed ? 'translate3d(0, 0, 0)' : 'translate3d(0, 24px, 0)',
          transitionDelay: '100ms',
        }}
      >
        {/* Subtle dark interior shadow so the silhouette head reads solid against the lower glass ribs */}
        <div className="relative w-full max-w-[780px] h-[64vh] sm:h-[72vh]">
          <div
            className="absolute left-1/2 bottom-0 -translate-x-1/2 w-[56%] h-[58%] rounded-t-full bg-black/85 blur-2xl"
          />
          <Image
            src="/hero-silhouette.jpg"
            alt=""
            fill
            priority
            sizes="(max-width: 768px) 100vw, 780px"
            className="object-cover object-[50%_22%] mix-blend-screen contrast-115 opacity-95"
            style={{
              WebkitMaskImage:
                'radial-gradient(ellipse 68% 82% at 50% 60%, #000 42%, transparent 88%)',
              maskImage:
                'radial-gradient(ellipse 68% 82% at 50% 60%, #000 42%, transparent 88%)',
            }}
          />
        </div>
      </div>

      {/* Bottom & Subtle Film Grain Polish */}
      <NoiseTexture
        frequency={0.75}
        octaves={3}
        slope={0.1}
        noiseOpacity={0.14}
        className="z-[3]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-44 z-[4] bg-gradient-to-t from-[#000000] via-[#000000]/75 to-transparent"
      />

      {/* Foreground Grid Layout Matching Editorial Reference */}
      <div className="relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex-1 flex flex-col justify-between pt-28 sm:pt-32 pb-8 sm:pb-10">
        {/* Top-Left Primary Statement & Subtitle */}
        <div className="max-w-2xl">
          <h1 className="text-3xl sm:text-4xl lg:text-[2.85rem] font-normal tracking-[-0.025em] leading-[1.15] text-white">
            <span className="block overflow-hidden pb-0.5">
              <span
                className="block transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
                style={{
                  transform: revealed ? 'translate3d(0, 0, 0)' : 'translate3d(0, 110%, 0)',
                  opacity: revealed ? 1 : 0,
                  transitionDelay: '100ms',
                }}
              >
                Turn Visitors Into Buyers.
              </span>
            </span>
            <span className="block overflow-hidden pb-0.5">
              <span
                className="block transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
                style={{
                  transform: revealed ? 'translate3d(0, 0, 0)' : 'translate3d(0, 110%, 0)',
                  opacity: revealed ? 1 : 0,
                  transitionDelay: '220ms',
                }}
              >
                Automate 82% of Support.
              </span>
            </span>
          </h1>

          <p
            className="text-xs sm:text-sm text-zinc-300/80 max-w-md mt-4 leading-relaxed transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
            style={{
              opacity: revealed ? 1 : 0,
              transform: revealed ? 'translate3d(0, 0, 0)' : 'translate3d(0, 16px, 0)',
              transitionDelay: '340ms',
            }}
          >
            0.38s storefronts, commission-free QR booking systems, and 24/7 AI agents engineered to drive conversion and launch on your domain in 48 hours.
          </p>
        </div>

        {/* Middle-Right Action Anchor (Mirrors "Discover More" in Reference) */}
        <div
          className="my-auto flex justify-end pt-8 sm:pt-0 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
          style={{
            opacity: revealed ? 1 : 0,
            transform: revealed ? 'translate3d(0, 0, 0)' : 'translate3d(0, 14px, 0)',
            transitionDelay: '400ms',
          }}
        >
          <Link
            href="/projects"
            className="group inline-flex items-center gap-2.5 text-sm font-medium text-white/90 hover:text-white transition-colors"
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 14 14"
              fill="none"
              aria-hidden="true"
              className="text-white/80 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
            >
              <path
                d="M3 3L11 11M11 11V4.5M11 11H4.5"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span className="border-b border-transparent group-hover:border-white/50 pb-0.5 transition-colors">
              See Our Work
            </span>
          </Link>
        </div>

        {/* Bottom Row: Left Sub-Statement + Right Scroll Capsule */}
        <div
          className="flex items-end justify-between gap-6 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
          style={{
            opacity: revealed ? 1 : 0,
            transform: revealed ? 'translate3d(0, 0, 0)' : 'translate3d(0, 14px, 0)',
            transitionDelay: '480ms',
          }}
        >
          <p className="text-lg sm:text-xl font-normal tracking-[-0.015em] leading-[1.3] text-white/90">
            Engineered for Speed.
            <br />
            Shipped in 48 Hours.
          </p>

          <button
            type="button"
            onClick={scrollPastHero}
            aria-label="Scroll to overview"
            className="group w-9 h-16 rounded-full border border-white/25 bg-black/50 backdrop-blur-sm hover:border-white/60 transition-colors flex items-center justify-center text-white/80 hover:text-white cursor-pointer shrink-0"
          >
            <svg
              width="14"
              height="16"
              viewBox="0 0 14 16"
              fill="none"
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:translate-y-1"
            >
              <path
                d="M7 2V13.5M7 13.5L2.5 9M7 13.5L11.5 9"
                stroke="currentColor"
                strokeWidth="1.35"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}

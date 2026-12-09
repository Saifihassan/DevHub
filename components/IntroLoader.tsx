'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { PixelGlyph } from '@/components/PixelWordmark';

export default function IntroLoader() {
  const [isDone, setIsDone] = useState(false);
  // Stage 1: Pixelated V forms in center
  // Stage 2: DE emerges from behind V to the left, HUB emerges from behind V to the right
  // Stage 3: Hairline rule & label settle
  // Stage 4: Fade-out reveal
  const [stage, setStage] = useState<1 | 2 | 3 | 4>(1);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const timersRef = useRef<Array<ReturnType<typeof setTimeout>>>([]);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const clearTimers = useCallback(() => {
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  const finishIntro = useCallback(() => {
    clearTimers();
    if (audioRef.current) {
      audioRef.current.pause();
    }
    setStage(4);
    document.documentElement.classList.remove('devhub-intro-active');
    window.dispatchEvent(new CustomEvent('devhub:intro-done'));
    const endTimer = setTimeout(() => setIsDone(true), 420);
    timersRef.current.push(endTimer);
  }, [clearTimers]);

  const startSequence = useCallback(() => {
    clearTimers();
    setIsDone(false);
    setStage(1);
    setProgress(0);
    document.documentElement.classList.add('devhub-intro-active');
    window.dispatchEvent(new CustomEvent('devhub:intro-start'));

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setStage(3);
      setProgress(100);
      const t = setTimeout(finishIntro, 400);
      timersRef.current.push(t);
      return;
    }

    const playAudio = () => {
      if (audioRef.current) {
        audioRef.current.currentTime = 0;
        audioRef.current.play().catch(() => {});
      }
    };
    playAudio();

    const t2 = setTimeout(() => setStage(2), 680);
    const t3 = setTimeout(() => setStage(3), 1480);
    const t4 = setTimeout(() => {
      setStage(4);
      document.documentElement.classList.remove('devhub-intro-active');
      window.dispatchEvent(new CustomEvent('devhub:intro-done'));
    }, 2180);
    const t5 = setTimeout(() => {
      setIsDone(true);
    }, 2620);

    timersRef.current.push(t2, t3, t4, t5);

    const start = performance.now();
    const duration = 2050;
    intervalRef.current = setInterval(() => {
      const elapsed = performance.now() - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);
      if (pct >= 100 && intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    }, 30);
  }, [clearTimers, finishIntro]);

  useEffect(() => {
    const initRaf = requestAnimationFrame(() => {
      startSequence();
    });

    const handleReplay = () => {
      startSequence();
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && document.documentElement.classList.contains('devhub-intro-active')) {
        finishIntro();
      }
    };

    window.addEventListener('devhub:replay-intro', handleReplay);
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      cancelAnimationFrame(initRaf);
      clearTimers();
      window.removeEventListener('devhub:replay-intro', handleReplay);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [clearTimers, finishIntro, startSequence]);

  if (isDone) return null;

  const glyphBox = 'w-8 h-8 sm:w-12 sm:h-12 md:w-14 md:h-14';

  return (
    <div
      id="devhub-intro-overlay"
      role="dialog"
      aria-label="DEVHUB intro animation"
      className={`fixed inset-0 z-[99999] bg-[#000000] text-[#FFFFFF] flex flex-col items-center justify-between p-6 sm:p-10 overflow-hidden select-none transition-all duration-500 ease-out ${
        stage === 4 ? 'opacity-0 scale-[1.015] pointer-events-none' : 'opacity-100 scale-100'
      }`}
    >
      <audio ref={audioRef} src="/intro-audio.mp4" preload="auto" playsInline />

      {/* Monochrome pixel grid texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage: 'radial-gradient(rgba(255, 255, 255, 0.7) 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }}
      />

      {/* Top Bar */}
      <div className="relative z-10 w-full max-w-6xl mx-auto flex items-center justify-between text-xs font-mono text-zinc-500">
        <div className="flex items-center gap-2.5">
          <span className="h-1.5 w-1.5 bg-white animate-pulse" />
          <span className="tracking-widest text-zinc-400">DEVHUB</span>
        </div>

        <button
          type="button"
          onClick={finishIntro}
          className="px-3.5 py-1.5 rounded-full border border-white/15 bg-black text-zinc-300 hover:text-white hover:border-white/40 transition-colors cursor-pointer text-xs font-sans font-medium"
        >
          Skip
        </button>
      </div>

      {/* Center Stage: Pixelated V appears first, DE emerges left & HUB emerges right from behind V */}
      <div className="relative z-10 flex flex-col items-center justify-center my-auto px-4">
        <div className="relative flex items-center justify-center" aria-label="DEVHUB">
          {/* LEFT WING ("DE") — masked behind V, slides out to the left */}
          <div className="relative z-10 overflow-hidden pr-1 sm:pr-1.5">
            <div
              className="flex items-center gap-1 sm:gap-1.5 text-white transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
              style={{
                transform: stage >= 2 ? 'translateX(0%)' : 'translateX(115%)',
                opacity: stage >= 2 ? 1 : 0,
              }}
            >
              <PixelGlyph letter="D" className={glyphBox} />
              <PixelGlyph letter="E" className={glyphBox} />
            </div>
          </div>

          {/* CENTER ANCHOR ("V") — Pixelated V appears first on screen on z-20 */}
          <div className="relative z-20 bg-[#000000] px-0.5 sm:px-1 text-white">
            <PixelGlyph letter="V" className={glyphBox} animateCells={true} />
          </div>

          {/* RIGHT WING ("HUB") — masked behind V, slides out to the right */}
          <div className="relative z-10 overflow-hidden pl-1 sm:pl-1.5">
            <div
              className="flex items-center gap-1 sm:gap-1.5 text-white transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
              style={{
                transform: stage >= 2 ? 'translateX(0%)' : 'translateX(-115%)',
                opacity: stage >= 2 ? 1 : 0,
              }}
            >
              <PixelGlyph letter="H" className={glyphBox} />
              <PixelGlyph letter="U" className={glyphBox} />
              <PixelGlyph letter="B" className={glyphBox} />
            </div>
          </div>
        </div>

        {/* Crisp Expanding Hairline */}
        <div
          className={`mt-6 flex flex-col items-center transition-all duration-500 ${
            stage >= 2 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
          }`}
        >
          <div
            className="h-px bg-gradient-to-r from-transparent via-white/70 to-transparent transition-all duration-700 ease-out"
            style={{ width: stage >= 3 ? '200px' : '40px' }}
          />
        </div>
      </div>

      {/* Bottom Minimalist Progress Readout */}
      <div className="relative z-10 w-full max-w-xs mx-auto flex flex-col gap-2">
        <div className="w-full h-[2px] bg-white/10 overflow-hidden">
          <div
            className="h-full bg-white transition-[width] duration-75 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="flex items-center justify-between font-mono text-[11px] text-zinc-500 tabular-nums">
          <span>LOADING</span>
          <span className="text-white">{progress}%</span>
        </div>
      </div>
    </div>
  );
}

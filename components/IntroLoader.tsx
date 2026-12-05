'use client';

import React, { useState, useEffect, useRef } from 'react';

export default function IntroLoader() {
  const [isDone, setIsDone] = useState(false);
  const [animStage, setAnimStage] = useState<number>(1);
  const [progress, setProgress] = useState<number>(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const isIntroActive =
      typeof document !== 'undefined' &&
      document.documentElement.classList.contains('devhub-intro-active');

    if (!isIntroActive) {
      setIsDone(true);
      return;
    }

    const playAudio = () => {
      if (audioRef.current) {
        audioRef.current.play().catch(() => {});
      }
    };

    playAudio();

    window.addEventListener('pointerdown', playAudio, { once: true });
    window.addEventListener('touchstart', playAudio, { once: true });
    window.addEventListener('keydown', playAudio, { once: true });

    const t2 = setTimeout(() => setAnimStage(2), 500);
    const t3 = setTimeout(() => setAnimStage(3), 1050);
    const t4 = setTimeout(() => {
      setAnimStage(4);
      sessionStorage.setItem('devhub_intro_seen', 'true');
    }, 1700);
    const t5 = setTimeout(() => {
      document.documentElement.classList.remove('devhub-intro-active');
      setIsDone(true);
    }, 2150);

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 3.5;
      });
    }, 50);

    return () => {
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
      clearTimeout(t5);
      clearInterval(interval);
      window.removeEventListener('pointerdown', playAudio);
      window.removeEventListener('touchstart', playAudio);
      window.removeEventListener('keydown', playAudio);
    };
  }, []);

  const handleSkip = () => {
    sessionStorage.setItem('devhub_intro_seen', 'true');
    if (audioRef.current) {
      audioRef.current.pause();
    }
    setAnimStage(4);
    document.documentElement.classList.remove('devhub-intro-active');
    setTimeout(() => setIsDone(true), 200);
  };

  if (isDone) return null;

  return (
    <div
      id="devhub-intro-overlay"
      className={`fixed inset-0 z-[99999] bg-[#f4f4f5] text-neutral-950 flex flex-col items-center justify-between p-6 sm:p-10 overflow-hidden select-none transition-opacity duration-300 ${
        animStage === 4 ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <audio ref={audioRef} src="/intro-audio.mp4" autoPlay preload="auto" playsInline />

      <div className="relative z-10 w-full flex items-center justify-between text-xs text-neutral-500 font-medium">
        <span translate="no" className="font-mono text-neutral-800">
          DEV HUB STUDIO
        </span>
        <button
          type="button"
          onClick={handleSkip}
          className="px-3.5 py-1.5 rounded-lg bg-white/75 backdrop-blur-xl border border-black/10 hover:border-black/30 text-neutral-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950"
        >
          Skip intro
        </button>
      </div>

      <div className="relative z-10 flex flex-col items-center justify-center my-auto text-center px-4">
        <div className="mb-5 p-5 rounded-2xl bg-white/75 backdrop-blur-2xl border border-black/10 shadow-[0_12px_36px_rgba(0,0,0,0.08)]">
          <svg
            width="100"
            height="88"
            viewBox="0 0 160 150"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            className={`transition-transform duration-500 ${
              animStage === 1 ? 'scale-95 opacity-80' : 'scale-100 opacity-100'
            }`}
          >
            <path
              d="M 60 20 L 10 75 L 60 130"
              fill="none"
              stroke="#09090B"
              strokeWidth="18"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M 100 10 L 60 140"
              fill="none"
              stroke={animStage >= 2 ? '#52525B' : '#A1A1AA'}
              strokeWidth="18"
              strokeLinecap="round"
              className="transition-colors duration-300"
            />
            <path
              d="M 100 20 L 150 75 L 100 130"
              fill="none"
              stroke="#09090B"
              strokeWidth="18"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        <div
          className={`flex flex-col items-center transition-opacity duration-500 ${
            animStage >= 2 ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <div translate="no" className="text-3xl sm:text-4xl font-bold tracking-tight flex items-center gap-1">
            <span className="text-neutral-950">Dev</span>
            <span className="px-2 py-0.5 rounded-lg bg-neutral-950 text-white">Hub</span>
          </div>
          <p
            className={`mt-2 text-xs font-medium text-neutral-500 transition-opacity duration-500 ${
              animStage >= 3 ? 'opacity-100' : 'opacity-0'
            }`}
          >
            Websites, Stores &amp; Business Software
          </p>
        </div>
      </div>

      <div className="relative z-10 w-full max-w-xs mx-auto flex flex-col items-center gap-2">
        <div className="w-full h-1 bg-black/10 rounded-full overflow-hidden">
          <div
            className="h-full bg-neutral-950 rounded-full transition-[width] duration-75"
            style={{ width: `${Math.min(100, progress)}%` }}
          />
        </div>
        <div className="w-full flex items-center justify-between text-[11px] font-mono text-neutral-500 tabular-nums">
          <span>Loading…</span>
          <span className="text-neutral-900 font-medium">{Math.min(100, Math.round(progress))}%</span>
        </div>
      </div>
    </div>
  );
}

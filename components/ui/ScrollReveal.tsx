'use client';

import React, { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';

type RevealVariant = 'mask' | 'curtain-x' | 'rise';

interface ScrollRevealProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  variant?: RevealVariant;
  delay?: number;
  duration?: number;
  offset?: number;
}

/**
 * Reliable clip-path & transform reveal animation.
 * Triggers as soon as any part of the container approaches the viewport
 * and waits cleanly if the intro preloader is currently active.
 */
export function ScrollReveal({
  children,
  className,
  variant = 'mask',
  delay = 0,
  duration = 750,
  offset = 28,
  style,
  ...props
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const inViewRef = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) {
      queueMicrotask(() => setVisible(true));
      return;
    }

    const isIntroRunning = () =>
      document.documentElement.classList.contains('devhub-intro-active');

    const checkInViewport = () => {
      const rect = el.getBoundingClientRect();
      return rect.top <= window.innerHeight + 80 && rect.bottom >= -80;
    };

    const tryReveal = () => {
      if ((inViewRef.current || checkInViewport()) && !isIntroRunning()) {
        setVisible(true);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            inViewRef.current = true;
            tryReveal();
          }
        }
      },
      { threshold: 0, rootMargin: '80px 0px 80px 0px' }
    );

    observer.observe(el);

    const onIntroDone = () => {
      requestAnimationFrame(tryReveal);
    };

    const onIntroStart = () => {
      setVisible(false);
    };

    const onScroll = () => {
      tryReveal();
    };

    window.addEventListener('devhub:intro-done', onIntroDone);
    window.addEventListener('devhub:intro-start', onIntroStart);
    window.addEventListener('scroll', onScroll, { passive: true });

    // Initial check if navigated client-side without preloader
    const raf = requestAnimationFrame(tryReveal);

    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      window.removeEventListener('devhub:intro-done', onIntroDone);
      window.removeEventListener('devhub:intro-start', onIntroStart);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const hiddenClip =
    variant === 'curtain-x'
      ? 'inset(0 100% 0 0)'
      : variant === 'mask'
      ? 'inset(0 0 14% 0)'
      : 'inset(0 0 0 0)';

  const hiddenTransform =
    variant === 'curtain-x'
      ? 'translate3d(-24px, 0, 0) scale(0.99)'
      : `translate3d(0, ${offset}px, 0) scale(0.985)`;

  return (
    <div
      ref={ref}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translate3d(0, 0, 0) scale(1)' : hiddenTransform,
        clipPath: visible ? 'inset(0 0 0 0)' : hiddenClip,
        filter: visible ? 'blur(0px)' : 'blur(5px)',
        transitionProperty: 'opacity, transform, clip-path, filter',
        transitionDuration: `${duration}ms`,
        transitionDelay: `${delay}ms`,
        transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
        willChange: visible ? 'auto' : 'opacity, transform, clip-path, filter',
        ...style,
      }}
      className={cn(className)}
      {...props}
    >
      {children}
    </div>
  );
}

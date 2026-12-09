'use client';

import React, { useEffect, useRef, useState } from 'react';

const DESKTOP_POINTER_QUERY = '(any-hover: hover) and (any-pointer: fine)';

/**
 * Editorial mix-blend-difference cursor follower.
 * A calm, weightless 8px dot that expands cleanly into a 38px inverted lens
 * over interactive links, buttons, and cards.
 */
export function SmoothCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [isInteractive, setIsInteractive] = useState(false);
  const [isPressed, setIsPressed] = useState(false);

  useEffect(() => {
    const mqPointer = window.matchMedia(DESKTOP_POINTER_QUERY);
    const mqMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    const sync = () => {
      const ok = mqPointer.matches && !mqMotion.matches;
      setEnabled(ok);
      if (!ok) setVisible(false);
    };

    sync();
    mqPointer.addEventListener('change', sync);
    mqMotion.addEventListener('change', sync);
    return () => {
      mqPointer.removeEventListener('change', sync);
      mqMotion.removeEventListener('change', sync);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const target = { x: -100, y: -100 };
    const current = { x: -100, y: -100 };
    let hasMoved = false;
    let rafId = 0;

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      if (!hasMoved) {
        current.x = e.clientX;
        current.y = e.clientY;
        hasMoved = true;
      }
      target.x = e.clientX;
      target.y = e.clientY;
      setVisible(true);

      const el = e.target as HTMLElement | null;
      const hit = el?.closest('a, button, [role="button"], input, select, textarea');
      setIsInteractive(Boolean(hit));
    };

    const onPointerLeave = () => setVisible(false);
    const onPointerDown = () => setIsPressed(true);
    const onPointerUp = () => setIsPressed(false);

    const tick = () => {
      current.x += (target.x - current.x) * 0.24;
      current.y += (target.y - current.y) * 0.24;

      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${current.x}px, ${current.y}px, 0) translate(-50%, -50%)`;
      }

      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('pointerup', onPointerUp, { passive: true });
    document.documentElement.addEventListener('pointerleave', onPointerLeave);
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      document.documentElement.removeEventListener('pointerleave', onPointerLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[9998] mix-blend-difference transition-opacity duration-200"
      style={{
        opacity: visible ? 1 : 0,
        willChange: 'transform, opacity',
      }}
    >
      <div
        className="rounded-full bg-white transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)]"
        style={{
          width: isInteractive ? '38px' : '9px',
          height: isInteractive ? '38px' : '9px',
          opacity: isInteractive ? 0.9 : 0.85,
          transform: isPressed ? 'scale(0.78)' : 'scale(1)',
        }}
      />
    </div>
  );
}

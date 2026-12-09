'use client';

import React, { useEffect, useRef } from 'react';
import { cn } from '@/lib/utils';

interface InteractiveThreadsProps {
  className?: string;
  /** Number of flowing monochrome threads */
  lineCount?: number;
  /** Amplitude of organic idle wave motion (px) */
  amplitude?: number;
  /** Pointer displacement strength (px) */
  pointerStrength?: number;
  /** Pointer influence radius (px) */
  pointerRadius?: number;
  /** Maximum opacity of threads */
  opacity?: number;
}

interface ThreadSpec {
  offsetNorm: number;
  freq1: number;
  freq2: number;
  speed1: number;
  speed2: number;
  phase: number;
  thickness: number;
  baseAlpha: number;
  ampScale: number;
}

/**
 * InteractiveThreads — React Bits `Threads`-inspired monochrome Canvas 2D surface.
 * Renders calm, silky hairline curves across a pure black canvas that gently
 * drift over time and bend/part smoothly around the pointer with spring inertia.
 */
export function InteractiveThreads({
  className,
  lineCount = 26,
  amplitude = 34,
  pointerStrength = 64,
  pointerRadius = 250,
  opacity = 1,
}: InteractiveThreadsProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;
    let isVisible = true;
    let width = 0;
    let height = 0;

    // Smoothed pointer state in container-local CSS coordinates
    const pointer = {
      targetX: 0,
      targetY: 0,
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      active: 0,
      targetActive: 0,
    };

    const threads: ThreadSpec[] = Array.from({ length: lineCount }, (_, i) => {
      const t = lineCount > 1 ? i / (lineCount - 1) : 0.5;
      // Concentrate thread density near the vertical center for an editorial horizon feel
      const centered = (t - 0.5) * 2;
      const curved = Math.sign(centered) * Math.pow(Math.abs(centered), 1.15);
      const centerWeight = 1 - Math.abs(centered);
      return {
        offsetNorm: 0.5 + curved * 0.34,
        freq1: 1.5 + (i % 5) * 0.22,
        freq2: 3.1 + (i % 7) * 0.27,
        speed1: 0.22 + (i % 4) * 0.035,
        speed2: -0.14 - (i % 3) * 0.03,
        phase: i * 0.38,
        thickness: 0.65 + centerWeight * 0.55,
        baseAlpha: 0.045 + Math.pow(centerWeight, 1.35) * 0.165,
        ampScale: 0.55 + Math.sin(t * Math.PI) * 0.65,
      };
    });

    const resize = () => {
      const rect = container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (pointer.x === 0 && pointer.y === 0) {
        pointer.x = width * 0.5;
        pointer.y = height * 0.5;
        pointer.targetX = pointer.x;
        pointer.targetY = pointer.y;
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      pointer.targetX = e.clientX - rect.left;
      pointer.targetY = e.clientY - rect.top;
      const inside =
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom;
      pointer.targetActive = inside ? 1 : 0;
    };

    const handlePointerLeave = () => {
      pointer.targetActive = 0;
    };

    const renderFrame = (timeMs: number) => {
      const t = timeMs * 0.001;

      // Smooth spring-like pointer tracking
      const prevX = pointer.x;
      const prevY = pointer.y;
      pointer.x += (pointer.targetX - pointer.x) * 0.085;
      pointer.y += (pointer.targetY - pointer.y) * 0.085;
      pointer.vx = (pointer.x - prevX) * 0.65 + pointer.vx * 0.35;
      pointer.vy = (pointer.y - prevY) * 0.65 + pointer.vy * 0.35;
      pointer.active += (pointer.targetActive - pointer.active) * 0.06;

      ctx.clearRect(0, 0, width, height);

      const segments = width < 640 ? 48 : 80;
      const radiusSq = pointerRadius * pointerRadius;

      for (let i = 0; i < threads.length; i++) {
        const th = threads[i];
        const baseY = height * th.offsetNorm;

        // Subtle horizontal brightness accent right around the pointer X without creating glow blobs
        const grad = ctx.createLinearGradient(0, 0, width, 0);
        const edgeAlpha = th.baseAlpha * 0.15;
        const midAlpha = th.baseAlpha;
        grad.addColorStop(0, `rgba(255, 255, 255, ${edgeAlpha.toFixed(4)})`);
        grad.addColorStop(0.22, `rgba(255, 255, 255, ${midAlpha.toFixed(4)})`);
        grad.addColorStop(0.5, `rgba(255, 255, 255, ${(midAlpha * 1.2).toFixed(4)})`);
        grad.addColorStop(0.78, `rgba(255, 255, 255, ${midAlpha.toFixed(4)})`);
        grad.addColorStop(1, `rgba(255, 255, 255, ${edgeAlpha.toFixed(4)})`);

        ctx.beginPath();
        ctx.strokeStyle = grad;
        ctx.lineWidth = th.thickness;

        let prevPx = 0;
        let prevPy = baseY;

        for (let s = 0; s <= segments; s++) {
          const u = s / segments;
          const px = u * width;

          // Taper wave amplitude smoothly toward the left/right edges
          const edgeEnvelope = Math.sin(u * Math.PI);
          const wave1 = Math.sin(u * Math.PI * th.freq1 + t * th.speed1 + th.phase);
          const wave2 = Math.cos(u * Math.PI * th.freq2 + t * th.speed2 + th.phase * 0.7);
          let py = baseY + (wave1 * 0.65 + wave2 * 0.35) * amplitude * th.ampScale * edgeEnvelope;

          // Smooth pointer displacement: threads part smoothly around the pointer with gentle velocity wake
          if (pointer.active > 0.004) {
            const dx = px - pointer.x;
            const dy = py - pointer.y;
            const distSq = dx * dx + dy * dy;
            if (distSq < radiusSq) {
              const dist = Math.sqrt(distSq);
              const normDist = dist / pointerRadius;
              const falloff = Math.pow(1 - normDist, 2.2);
              const dir = dy >= 0 ? 1 : -1;
              const push = dir * pointerStrength * falloff * pointer.active;
              const wake = Math.max(-24, Math.min(24, pointer.vy * 1.4)) * falloff * pointer.active;
              py += (push + wake) * edgeEnvelope;
            }
          }

          if (s === 0) {
            ctx.moveTo(px, py);
          } else {
            const midX = (prevPx + px) * 0.5;
            const midY = (prevPy + py) * 0.5;
            ctx.quadraticCurveTo(prevPx, prevPy, midX, midY);
          }

          prevPx = px;
          prevPy = py;
        }

        ctx.lineTo(prevPx, prevPy);
        ctx.stroke();
      }
    };

    const tick = (now: number) => {
      if (!isVisible) {
        rafId = 0;
        return;
      }
      renderFrame(now);
      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    resize();
    if (reducedMotion) {
      renderFrame(0);
    } else {
      rafId = window.requestAnimationFrame(tick);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        isVisible = Boolean(entry?.isIntersecting);
        if (isVisible && !reducedMotion && rafId === 0) {
          rafId = window.requestAnimationFrame(tick);
        }
      },
      { threshold: 0.01 }
    );
    observer.observe(container);

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('mouseleave', handlePointerLeave);

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('mouseleave', handlePointerLeave);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [amplitude, lineCount, pointerRadius, pointerStrength]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={cn('pointer-events-none absolute inset-0 overflow-hidden', className)}
      style={{ opacity }}
    >
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  );
}


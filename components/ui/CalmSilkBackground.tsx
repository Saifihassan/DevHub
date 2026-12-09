'use client';

import React, { useEffect, useRef } from 'react';
import { cn } from '@/lib/utils';

interface CalmSilkBackgroundProps extends React.HTMLAttributes<HTMLDivElement> {
  intensity?: number;
}

/**
 * Serene, ultra-smooth monochrome atmospheric wave & silk light canvas.
 * Zero grid squares, zero pixelated dots—just calm gallery-grade tonal movement.
 */
export function CalmSilkBackground({
  className,
  intensity = 1,
  ...props
}: CalmSilkBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    let width = 0;
    let height = 0;
    let rafId = 0;
    let paused = false;
    let time = 0;
    let last = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, Math.round(rect.width));
      height = Math.max(1, Math.round(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawFrame = (t: number) => {
      ctx.clearRect(0, 0, width, height);

      // Three overlapping slow monochrome radial light fields
      const cx1 = width * (0.5 + 0.16 * Math.sin(t * 0.18));
      const cy1 = height * (0.38 + 0.1 * Math.cos(t * 0.14));
      const r1 = Math.max(width, height) * 0.58;
      const g1 = ctx.createRadialGradient(cx1, cy1, 0, cx1, cy1, r1);
      g1.addColorStop(0, `rgba(255, 255, 255, ${0.075 * intensity})`);
      g1.addColorStop(0.45, `rgba(255, 255, 255, ${0.028 * intensity})`);
      g1.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = g1;
      ctx.fillRect(0, 0, width, height);

      const cx2 = width * (0.32 + 0.14 * Math.cos(t * 0.12));
      const cy2 = height * (0.62 + 0.12 * Math.sin(t * 0.16));
      const r2 = Math.max(width, height) * 0.5;
      const g2 = ctx.createRadialGradient(cx2, cy2, 0, cx2, cy2, r2);
      g2.addColorStop(0, `rgba(220, 220, 225, ${0.055 * intensity})`);
      g2.addColorStop(0.5, `rgba(180, 180, 188, ${0.018 * intensity})`);
      g2.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = g2;
      ctx.fillRect(0, 0, width, height);

      // Subtle curved silk horizon ribbons
      ctx.save();
      for (let i = 0; i < 3; i++) {
        ctx.beginPath();
        const baseY = height * (0.54 + i * 0.085);
        const amp = 26 + i * 10;
        const freq = 0.0022 + i * 0.0005;
        const phase = t * (0.22 + i * 0.07) + i * 1.4;

        ctx.moveTo(0, baseY);
        for (let x = 0; x <= width; x += 24) {
          const y =
            baseY +
            Math.sin(x * freq + phase) * amp +
            Math.cos(x * freq * 0.55 - phase * 0.7) * (amp * 0.45);
          ctx.lineTo(x, y);
        }
        ctx.strokeStyle = `rgba(255, 255, 255, ${(0.045 - i * 0.01) * intensity})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }
      ctx.restore();
    };

    const tick = (now: number) => {
      if (!paused) {
        const dt = last ? Math.min((now - last) / 1000, 0.1) : 0;
        last = now;
        if (!mq.matches) {
          time += dt;
        }
        drawFrame(time);
      }
      if (!mq.matches) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        paused = document.hidden || !entry.isIntersecting;
      },
      { threshold: 0 }
    );
    io.observe(canvas);

    const onVisibility = () => {
      paused = document.hidden;
    };
    document.addEventListener('visibilitychange', onVisibility);

    const ro = new ResizeObserver(() => {
      resize();
      drawFrame(time);
    });
    ro.observe(canvas);

    resize();
    drawFrame(time);
    if (!mq.matches) {
      rafId = requestAnimationFrame(tick);
    }

    return () => {
      cancelAnimationFrame(rafId);
      io.disconnect();
      ro.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [intensity]);

  return (
    <div
      aria-hidden="true"
      className={cn('pointer-events-none absolute inset-0 overflow-hidden bg-black', className)}
      {...props}
    >
      <canvas ref={canvasRef} className="size-full block" />
    </div>
  );
}


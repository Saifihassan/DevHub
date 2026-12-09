'use client';

import React, { useEffect, useRef, type ComponentPropsWithoutRef } from 'react';
import { cn } from '@/lib/utils';

interface ParticlesProps extends ComponentPropsWithoutRef<'div'> {
  className?: string;
  quantity?: number;
  staticity?: number;
  ease?: number;
  size?: number;
  refresh?: boolean;
  color?: string;
  vx?: number;
  vy?: number;
}

function hexToRgb(hex: string): number[] {
  let clean = hex.replace('#', '');
  if (clean.length === 3) {
    clean = clean
      .split('')
      .map((char) => char + char)
      .join('');
  }
  const hexInt = parseInt(clean, 16);
  if (Number.isNaN(hexInt)) return [200, 67, 82];
  return [(hexInt >> 16) & 255, (hexInt >> 8) & 255, hexInt & 255];
}

type Circle = {
  x: number;
  y: number;
  translateX: number;
  translateY: number;
  size: number;
  alpha: number;
  targetAlpha: number;
  dx: number;
  dy: number;
  magnetism: number;
};

export const Particles: React.FC<ParticlesProps> = ({
  className = '',
  quantity = 65,
  staticity = 45,
  ease = 45,
  size = 0.7,
  color = '#E27A85',
  vx = 0,
  vy = 0,
  ...props
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const contextRef = useRef<CanvasRenderingContext2D | null>(null);
  const circles = useRef<Circle[]>([]);
  const mouse = useRef({ x: 0, y: 0 });
  const canvasSize = useRef({ w: 0, h: 0 });
  const rafID = useRef<number | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    contextRef.current = ctx;

    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rgb = hexToRgb(color);

    const circleParams = (): Circle => ({
      x: Math.floor(Math.random() * canvasSize.current.w),
      y: Math.floor(Math.random() * canvasSize.current.h),
      translateX: 0,
      translateY: 0,
      size: Math.random() * 1.6 + size,
      alpha: 0,
      targetAlpha: parseFloat((Math.random() * 0.55 + 0.12).toFixed(2)),
      dx: (Math.random() - 0.5) * 0.15,
      dy: (Math.random() - 0.5) * 0.15,
      magnetism: 0.2 + Math.random() * 3.5,
    });

    const drawCircle = (circle: Circle, update = false) => {
      ctx.save();
      ctx.translate(circle.translateX, circle.translateY);
      ctx.beginPath();
      ctx.arc(circle.x, circle.y, circle.size, 0, 2 * Math.PI);
      ctx.fillStyle = `rgba(${rgb.join(', ')}, ${circle.alpha})`;
      ctx.fill();
      ctx.restore();
      if (!update) circles.current.push(circle);
    };

    const resize = () => {
      canvasSize.current.w = container.offsetWidth;
      canvasSize.current.h = container.offsetHeight;
      canvas.width = canvasSize.current.w * dpr;
      canvas.height = canvasSize.current.h * dpr;
      canvas.style.width = `${canvasSize.current.w}px`;
      canvas.style.height = `${canvasSize.current.h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      circles.current = [];
      const count = window.innerWidth < 768 ? Math.round(quantity * 0.4) : quantity;
      for (let i = 0; i < count; i++) {
        const c = circleParams();
        if (mq.matches) c.alpha = c.targetAlpha;
        drawCircle(c);
      }
    };

    const onMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const { w, h } = canvasSize.current;
      const x = e.clientX - rect.left - w / 2;
      const y = e.clientY - rect.top - h / 2;
      if (x < w / 2 && x > -w / 2 && y < h / 2 && y > -h / 2) {
        mouse.current.x = x;
        mouse.current.y = y;
      }
    };

    const animate = () => {
      if (mq.matches) return;
      ctx.clearRect(0, 0, canvasSize.current.w, canvasSize.current.h);
      for (let i = 0; i < circles.current.length; i++) {
        const c = circles.current[i];
        const edge = [
          c.x + c.translateX - c.size,
          canvasSize.current.w - c.x - c.translateX - c.size,
          c.y + c.translateY - c.size,
          canvasSize.current.h - c.y - c.translateY - c.size,
        ];
        const closest = Math.min(...edge);
        const remap = Math.max(0, Math.min(1, closest / 24));
        c.alpha = remap >= 1 ? Math.min(c.targetAlpha, c.alpha + 0.02) : c.targetAlpha * remap;
        c.x += c.dx + vx;
        c.y += c.dy + vy;
        c.translateX += (mouse.current.x / (staticity / c.magnetism) - c.translateX) / ease;
        c.translateY += (mouse.current.y / (staticity / c.magnetism) - c.translateY) / ease;
        drawCircle(c, true);
        if (
          c.x < -c.size ||
          c.x > canvasSize.current.w + c.size ||
          c.y < -c.size ||
          c.y > canvasSize.current.h + c.size
        ) {
          circles.current[i] = circleParams();
        }
      }
      rafID.current = requestAnimationFrame(animate);
    };

    resize();
    if (!mq.matches) rafID.current = requestAnimationFrame(animate);

    const ro = new ResizeObserver(resize);
    ro.observe(container);
    window.addEventListener('mousemove', onMouseMove, { passive: true });

    return () => {
      if (rafID.current !== null) cancelAnimationFrame(rafID.current);
      ro.disconnect();
      window.removeEventListener('mousemove', onMouseMove);
    };
  }, [color, ease, quantity, size, staticity, vx, vy]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={cn('pointer-events-none', className)}
      {...props}
    >
      <canvas ref={canvasRef} className="size-full" />
    </div>
  );
};


'use client';

import { useEffect, useState, type CSSProperties } from 'react';
import { cn } from '@/lib/utils';

interface LightRaysProps extends React.HTMLAttributes<HTMLDivElement> {
  count?: number;
  color?: string;
  blur?: number;
  speed?: number;
  length?: string;
}

type LightRay = {
  id: string;
  left: number;
  rotate: number;
  width: number;
  swing: number;
  delay: number;
  duration: number;
  intensity: number;
};

const createRays = (count: number, cycle: number): LightRay[] => {
  if (count <= 0) return [];

  return Array.from({ length: count }, (_, index) => {
    const t = count === 1 ? 0.5 : index / (count - 1);
    const left = 12 + t * 76 + (index % 2 === 0 ? 1 : -1) * 3;
    const rotate = -24 + t * 48;
    const width = 140 + ((index * 53) % 160);
    const swing = 1.6 + ((index * 7) % 12) * 0.14;
    const delay = (index * cycle) / Math.max(count, 1);
    const duration = cycle * (0.8 + ((index * 3) % 5) * 0.08);
    const intensity = 0.55 + ((index * 11) % 5) * 0.09;

    return {
      id: `ray-${index}`,
      left,
      rotate,
      width,
      swing,
      delay,
      duration,
      intensity,
    };
  });
};

export function LightRays({
  className,
  style,
  count = 6,
  color = 'rgba(255, 255, 255, 0.16)',
  blur = 40,
  speed = 14,
  length = '80vh',
  ...props
}: LightRaysProps) {
  const [rays, setRays] = useState<LightRay[]>([]);
  const cycleDuration = Math.max(speed, 0.1);

  useEffect(() => {
    queueMicrotask(() => setRays(createRays(count, cycleDuration)));
  }, [count, cycleDuration]);

  return (
    <div
      aria-hidden="true"
      className={cn(
        'pointer-events-none absolute inset-0 isolate overflow-hidden rounded-[inherit]',
        className
      )}
      style={
        {
          '--light-rays-blur': `${blur}px`,
          '--light-rays-length': length,
          ...style,
        } as CSSProperties
      }
      {...props}
    >
      <div className="absolute inset-0 overflow-hidden">
        <div
          className="absolute inset-0 opacity-65"
          style={{
            background: `radial-gradient(circle at 25% 10%, ${color}, transparent 68%)`,
          }}
        />
        <div
          className="absolute inset-0 opacity-55"
          style={{
            background: `radial-gradient(circle at 75% 8%, ${color}, transparent 72%)`,
          }}
        />
        {rays.map((ray) => (
          <div
            key={ray.id}
            className="pointer-events-none absolute -top-[14%] h-[var(--light-rays-length)] origin-top -translate-x-1/2 rounded-full mix-blend-screen blur-[var(--light-rays-blur)] animate-light-ray"
            style={
              {
                left: `${ray.left}%`,
                width: `${ray.width}px`,
                background: `linear-gradient(to bottom, ${color}, transparent)`,
                '--ray-from': `${ray.rotate - ray.swing}deg`,
                '--ray-to': `${ray.rotate + ray.swing}deg`,
                '--ray-peak': `${ray.intensity}`,
                animationDuration: `${ray.duration}s`,
                animationDelay: `-${ray.delay}s`,
              } as CSSProperties
            }
          />
        ))}
      </div>
    </div>
  );
}

'use client';

import React, { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';

interface MeteorsProps {
  number?: number;
  minDelay?: number;
  maxDelay?: number;
  minDuration?: number;
  maxDuration?: number;
  angle?: number;
  className?: string;
}

export const Meteors = ({
  number = 14,
  minDelay = 0.2,
  maxDelay = 3.5,
  minDuration = 3,
  maxDuration = 8,
  angle = 215,
  className,
}: MeteorsProps) => {
  const [meteorStyles, setMeteorStyles] = useState<Array<React.CSSProperties>>([]);

  useEffect(() => {
    const w = typeof window !== 'undefined' ? window.innerWidth : 1200;
    const styles = Array.from({ length: number }, (_, i) => {
      const leftRatio = (i + 0.5) / number;
      return {
        '--angle': `${-angle}deg`,
        top: '-4%',
        left: `${Math.round(leftRatio * w)}px`,
        animationDelay: `${(minDelay + ((i * 0.73) % (maxDelay - minDelay))).toFixed(2)}s`,
        animationDuration: `${Math.round(minDuration + ((i * 1.37) % (maxDuration - minDuration)))}s`,
      } as React.CSSProperties;
    });
    queueMicrotask(() => setMeteorStyles(styles));
  }, [number, minDelay, maxDelay, minDuration, maxDuration, angle]);

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {meteorStyles.map((style, idx) => (
        <span
          key={idx}
          style={style}
          className={cn(
            'animate-meteor-streak pointer-events-none absolute size-0.5 rounded-full bg-white shadow-[0_0_0_1px_rgba(255,255,255,0.18)]',
            className
          )}
        >
          <span className="pointer-events-none absolute top-1/2 -z-10 h-px w-16 -translate-y-1/2 bg-gradient-to-r from-white/75 to-transparent" />
        </span>
      ))}
    </div>
  );
};


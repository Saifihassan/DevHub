'use client';

import React, { type CSSProperties } from 'react';
import { cn } from '@/lib/utils';

interface BorderBeamProps {
  size?: number;
  duration?: number;
  delay?: number;
  colorFrom?: string;
  colorTo?: string;
  className?: string;
  style?: CSSProperties;
  reverse?: boolean;
  borderWidth?: number;
}

export function BorderBeam({
  className,
  size = 110,
  delay = 0,
  duration = 7,
  colorFrom = '#FFFFFF',
  colorTo = '#52525B',
  style,
  reverse = false,
  borderWidth = 1.5,
}: BorderBeamProps) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 rounded-[inherit] border border-transparent [mask-clip:padding-box,border-box] [mask-composite:intersect] [mask-image:linear-gradient(transparent,transparent),linear-gradient(#000,#000)]"
      style={{ borderWidth: `${borderWidth}px` }}
    >
      <div
        className={cn('absolute aspect-square rounded-full animate-border-beam', className)}
        style={
          {
            width: `${size}px`,
            offsetPath: `rect(0 auto auto 0 round ${size}px)`,
            background: `linear-gradient(to left, ${colorFrom}, ${colorTo}, transparent)`,
            animationDuration: `${duration}s`,
            animationDelay: `-${delay}s`,
            animationDirection: reverse ? 'reverse' : 'normal',
            ...style,
          } as CSSProperties
        }
      />
    </div>
  );
}

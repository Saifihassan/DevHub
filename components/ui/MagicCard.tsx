'use client';

import React, { useCallback, useEffect, useRef } from 'react';
import { cn } from '@/lib/utils';

interface MagicCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children?: React.ReactNode;
  className?: string;
  innerClassName?: string;
  gradientSize?: number;
  gradientColor?: string;
  gradientOpacity?: number;
  gradientFrom?: string;
  gradientTo?: string;
}

/**
 * Monochrome pointer-tracking spotlight border and surface illumination card.
 */
export function MagicCard({
  children,
  className,
  innerClassName,
  gradientSize = 260,
  gradientColor = 'rgba(255, 255, 255, 0.08)',
  gradientOpacity = 1,
  gradientFrom = '#FFFFFF',
  gradientTo = '#52525B',
  ...props
}: MagicCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  const updateCoords = useCallback((clientX: number, clientY: number) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${clientX - rect.left}px`);
    el.style.setProperty('--my', `${clientY - rect.top}px`);
  }, []);

  const resetCoords = useCallback(() => {
    const el = cardRef.current;
    if (!el) return;
    el.style.setProperty('--mx', `-${gradientSize * 2}px`);
    el.style.setProperty('--my', `-${gradientSize * 2}px`);
  }, [gradientSize]);

  useEffect(() => {
    resetCoords();
  }, [resetCoords]);

  return (
    <div
      ref={cardRef}
      onPointerMove={(e) => updateCoords(e.clientX, e.clientY)}
      onPointerEnter={(e) => updateCoords(e.clientX, e.clientY)}
      onPointerLeave={resetCoords}
      style={
        {
          '--mx': `-${gradientSize * 2}px`,
          '--my': `-${gradientSize * 2}px`,
          '--gsize': `${gradientSize}px`,
          '--gfrom': gradientFrom,
          '--gto': gradientTo,
          '--gcolor': gradientColor,
          '--gopacity': gradientOpacity,
        } as React.CSSProperties
      }
      className={cn(
        'group/magic relative isolate overflow-hidden rounded-2xl p-px transition-transform duration-300',
        className
      )}
      {...props}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 rounded-[inherit] transition-opacity duration-300"
        style={{
          background:
            'radial-gradient(var(--gsize) circle at var(--mx) var(--my), var(--gfrom), var(--gto) 40%, rgba(255, 255, 255, 0.10) 100%)',
        }}
      />

      <div
        className={cn(
          'relative h-full w-full rounded-[calc(inherit-1px)] bg-[#070707]/95 overflow-hidden',
          innerClassName
        )}
        style={{ borderRadius: 'inherit' }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-300 group-hover/magic:opacity-100"
          style={{
            background:
              'radial-gradient(var(--gsize) circle at var(--mx) var(--my), var(--gcolor), transparent 80%)',
          }}
        />
        <div className="relative z-20 h-full">{children}</div>
      </div>
    </div>
  );
}

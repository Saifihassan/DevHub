'use client';

import type { ComponentProps, CSSProperties } from 'react';
import { useMemo } from 'react';
import { cn } from '@/lib/utils';

export interface GlareHoverProps extends ComponentProps<'div'> {
  color?: `#${string}`;
  opacity?: number;
  angle?: number;
  size?: number;
  duration?: number;
  playOnce?: boolean;
}

function parseHEX(color: `#${string}`, opacity: number): string {
  const hex = color.replace('#', '');
  const parse = (h: string) => Number.parseInt(h, 16);
  if (/^[0-9A-Fa-f]{6}$/.test(hex)) {
    return `rgba(${parse(hex.slice(0, 2))},${parse(hex.slice(2, 4))},${parse(hex.slice(4, 6))},${opacity})`;
  }
  if (/^[0-9A-Fa-f]{3}$/.test(hex)) {
    return `rgba(${parse(hex[0] + hex[0])},${parse(hex[1] + hex[1])},${parse(hex[2] + hex[2])},${opacity})`;
  }
  return color;
}

/**
 * Diagonal specular glare sweep on pointer hover.
 */
export function GlareHover({
  children,
  color = '#F5F3EF',
  opacity = 0.14,
  angle = -45,
  size = 240,
  duration = 650,
  playOnce = false,
  className,
  style,
  ...props
}: GlareHoverProps) {
  const rgba = useMemo(() => parseHEX(color, opacity), [color, opacity]);

  const cssVars = {
    '--gh-angle': `${angle}deg`,
    '--gh-duration': `${duration}ms`,
    '--gh-size': `${size}%`,
    '--gh-rgba': rgba,
    ...style,
  } as CSSProperties;

  return (
    <div
      {...props}
      className={cn(
        'relative overflow-hidden',
        "before:pointer-events-none before:absolute before:inset-0 before:z-30 before:bg-no-repeat before:content-['']",
        'before:[background-image:linear-gradient(var(--gh-angle),transparent_60%,var(--gh-rgba)_70%,transparent,transparent_100%)]',
        'before:[background-size:var(--gh-size)_var(--gh-size),100%_100%]',
        'before:[background-position:-100%_-100%,0_0]',
        !playOnce &&
          'before:transition-[background-position] before:duration-[var(--gh-duration)] before:ease-in-out',
        playOnce &&
          'before:transition-none hover:before:transition-[background-position] hover:before:duration-[var(--gh-duration)]',
        'hover:before:[background-position:100%_100%,0_0]',
        className
      )}
      style={cssVars}
    >
      {children}
    </div>
  );
}


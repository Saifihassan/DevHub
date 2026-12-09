'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';

type As = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p' | 'span';

type KineticTextProps = React.HTMLAttributes<HTMLElement> & {
  text: string;
  as?: As;
};

/**
 * Interactive kinetic typography whose characters swell in weight under pointer proximity.
 */
export function KineticText({
  text,
  as: Tag = 'h2',
  className = '',
  style,
  ...rest
}: KineticTextProps) {
  const mergedStyle = {
    '--hover-padding': 'calc(1em / 20)',
    '--text-stroke-width': 'calc(1em * 100 / 6000)',
    ...(style as React.CSSProperties | undefined),
  } as React.CSSProperties;

  return (
    <Tag {...rest} className={cn('flex flex-wrap', className)} style={mergedStyle}>
      {text.split('').map((letter, i) => (
        <span
          key={i}
          aria-hidden="true"
          className="inline-block transition-[font-weight,padding,color] duration-300 ease-out hover:[padding-inline:var(--hover-padding)] hover:text-zinc-300 has-[+span:hover]:[padding-inline:calc(var(--hover-padding)*0.5)] [:hover+&]:[padding-inline:calc(var(--hover-padding)*0.5)]"
        >
          {letter === ' ' ? '\u00A0' : letter}
        </span>
      ))}
      <span className="sr-only">{text}</span>
    </Tag>
  );
}

interface HyperTextProps extends React.HTMLAttributes<HTMLSpanElement> {
  children: string;
  duration?: number;
  animateOnHover?: boolean;
  characterSet?: string;
}

const DEFAULT_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';

/**
 * Character-scrambling interactive text reveal on hover.
 */
export function HyperText({
  children,
  className,
  duration = 550,
  animateOnHover = true,
  characterSet = DEFAULT_CHARS,
  ...props
}: HyperTextProps) {
  const [displayText, setDisplayText] = useState<string>(children);
  const animRef = useRef<number | null>(null);
  const isAnimatingRef = useRef(false);

  const trigger = useCallback(() => {
    if (!animateOnHover || isAnimatingRef.current) return;
    isAnimatingRef.current = true;
    const start = performance.now();
    const chars = children.split('');

    const step = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const locked = Math.floor(progress * chars.length);
      const next = chars
        .map((c, idx) => {
          if (c === ' ') return ' ';
          if (idx < locked) return c;
          return characterSet[Math.floor(Math.random() * characterSet.length)];
        })
        .join('');
      setDisplayText(next);
      if (progress < 1) {
        animRef.current = requestAnimationFrame(step);
      } else {
        setDisplayText(children);
        isAnimatingRef.current = false;
      }
    };

    animRef.current = requestAnimationFrame(step);
  }, [animateOnHover, characterSet, children, duration]);

  useEffect(() => {
    const id = animRef.current;
    return () => {
      if (id !== null) cancelAnimationFrame(id);
    };
  }, [children]);

  return (
    <span
      onMouseEnter={trigger}
      className={cn('inline-block cursor-default', className)}
      {...props}
    >
      {displayText}
    </span>
  );
}


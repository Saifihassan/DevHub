'use client';

import React, { type ComponentPropsWithoutRef, type CSSProperties } from 'react';
import { cn } from '@/lib/utils';

export interface ShimmerButtonProps extends ComponentPropsWithoutRef<'button'> {
  shimmerColor?: string;
  shimmerSize?: string;
  borderRadius?: string;
  shimmerDuration?: string;
  background?: string;
  className?: string;
  children?: React.ReactNode;
}

export const ShimmerButton = React.forwardRef<HTMLButtonElement, ShimmerButtonProps>(
  (
    {
      shimmerColor = '#FFFFFF',
      shimmerSize = '0.07em',
      shimmerDuration = '2.8s',
      borderRadius = '9999px',
      background = '#FFFFFF',
      className,
      children,
      ...props
    },
    ref
  ) => {
    const isLightBg = background.toLowerCase() === '#ffffff' || background.toLowerCase() === '#fff';
    return (
      <button
        style={
          {
            '--spread': '90deg',
            '--shimmer-color': shimmerColor,
            '--radius': borderRadius,
            '--speed': shimmerDuration,
            '--cut': shimmerSize,
            '--bg': background,
          } as CSSProperties
        }
        className={cn(
          'group relative z-0 inline-flex cursor-pointer items-center justify-center overflow-hidden [border-radius:var(--radius)] border border-white/25 px-6 py-3 whitespace-nowrap [background:var(--bg)]',
          isLightBg ? 'text-black hover:bg-zinc-200' : 'text-white',
          'transform-gpu transition-all duration-300 ease-out hover:scale-[1.02] active:scale-[0.98]',
          className
        )}
        ref={ref}
        {...props}
      >
        <div
          aria-hidden="true"
          className="-z-30 blur-[2px] @container-[size] absolute inset-0 overflow-visible"
        >
          <div className="animate-shimmer-slide absolute inset-0 aspect-square h-[100cqh] rounded-none">
            <div className="animate-spin-around absolute -inset-full w-auto rotate-0 [background:conic-gradient(from_calc(270deg-(var(--spread)*0.5)),transparent_0,var(--shimmer-color)_var(--spread),transparent_var(--spread))]" />
          </div>
        </div>
        <span className="relative z-10 flex items-center gap-2">{children}</span>
        <div
          aria-hidden="true"
          className="absolute inset-[var(--cut)] -z-20 [border-radius:var(--radius)] [background:var(--bg)]"
        />
      </button>
    );
  }
);

ShimmerButton.displayName = 'ShimmerButton';

'use client';

import React from 'react';
import { cn } from '@/lib/utils';

export function InteractiveHoverButton({
  children,
  className,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      className={cn(
        'group relative w-auto cursor-pointer overflow-hidden rounded-full border border-white/20 bg-black px-6 py-3 text-center text-sm font-medium text-white transition-colors duration-300 hover:border-white/60',
        className
      )}
      {...props}
    >
      <div className="flex items-center justify-center gap-2.5">
        <div className="h-1.5 w-1.5 rounded-full bg-white transition-all duration-300 group-hover:scale-[120]" />
        <span className="inline-block transition-all duration-300 group-hover:translate-x-10 group-hover:opacity-0">
          {children}
        </span>
      </div>
      <div className="absolute inset-0 z-10 flex translate-x-10 items-center justify-center gap-2 text-black font-semibold opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100">
        <span>{children}</span>
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M5 12h14" />
          <path d="m12 5 7 7-7 7" />
        </svg>
      </div>
    </button>
  );
}

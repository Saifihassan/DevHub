'use client';

import React from 'react';
import Link from 'next/link';
import { PixelWordmark } from '@/components/PixelWordmark';

interface DevHubLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  withTagline?: boolean;
  asLink?: boolean;
  href?: string;
}

export default function DevHubLogo({
  className = '',
  size = 'md',
  withTagline = false,
  asLink = true,
  href = '/',
}: DevHubLogoProps) {
  const scales = {
    sm: { glyph: 'w-3.5 h-3.5', gap: 'gap-0.5', tagText: 'text-[9px]' },
    md: { glyph: 'w-4 h-4 sm:w-[18px] sm:h-[18px]', gap: 'gap-[3px]', tagText: 'text-[10px]' },
    lg: { glyph: 'w-5 h-5 sm:w-6 sm:h-6', gap: 'gap-1', tagText: 'text-[11px]' },
    xl: { glyph: 'w-7 h-7 sm:w-8 sm:h-8', gap: 'gap-1.5', tagText: 'text-xs' },
  };

  const current = scales[size];

  const content = (
    <div className={`inline-flex flex-col justify-center group select-none ${className}`}>
      <PixelWordmark
        glyphSizeClass={current.glyph}
        gapClass={current.gap}
        className="text-white transition-opacity duration-200 group-hover:opacity-80"
      />
      {withTagline && (
        <span className={`font-mono text-zinc-400 mt-1.5 tracking-[0.18em] ${current.tagText}`}>
          ENGINEERING THE FUTURE
        </span>
      )}
    </div>
  );

  if (asLink) {
    return (
      <Link href={href} className="inline-flex items-center rounded-md focus-visible:outline-none">
        {content}
      </Link>
    );
  }

  return content;
}

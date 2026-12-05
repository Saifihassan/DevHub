'use client';

import React from 'react';
import Link from 'next/link';

interface DevHubLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  withTagline?: boolean;
  glow?: boolean;
  asLink?: boolean;
  href?: string;
  tone?: 'light' | 'dark';
}

export default function DevHubLogo({
  className = '',
  size = 'md',
  withTagline = true,
  asLink = true,
  href = '/',
  tone = 'light',
}: DevHubLogoProps) {
  const scales = {
    sm: { iconH: 24, devText: 'text-base', tagText: 'text-[9px]', gap: 'gap-2' },
    md: { iconH: 28, devText: 'text-xl', tagText: 'text-[10px]', gap: 'gap-2.5' },
    lg: { iconH: 36, devText: 'text-2xl', tagText: 'text-[11px]', gap: 'gap-3' },
    xl: { iconH: 48, devText: 'text-4xl', tagText: 'text-xs', gap: 'gap-3.5' },
  };

  const current = scales[size];
  const isLight = tone === 'light';

  const content = (
    <div translate="no" className={`inline-flex items-center ${current.gap} group select-none ${className}`}>
      <div className="relative flex-shrink-0">
        <svg
          height={current.iconH}
          viewBox="0 0 160 150"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          className="transition-transform duration-200 group-hover:scale-105"
        >
          <path
            d="M 60 20 L 10 75 L 60 130"
            fill="none"
            stroke={isLight ? '#09090B' : '#FFFFFF'}
            strokeWidth="18"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M 100 10 L 60 140"
            fill="none"
            stroke={isLight ? '#71717A' : '#A1A1AA'}
            strokeWidth="18"
            strokeLinecap="round"
          />
          <path
            d="M 100 20 L 150 75 L 100 130"
            fill="none"
            stroke={isLight ? '#09090B' : '#FFFFFF'}
            strokeWidth="18"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      <div className="flex flex-col justify-center leading-none">
        <div className={`font-bold tracking-tight ${current.devText} flex items-center gap-1`}>
          <span className={isLight ? 'text-neutral-950' : 'text-white'}>Dev</span>
          <span
            className={`px-1.5 py-0.5 rounded-md text-[0.82em] leading-none font-bold ${
              isLight ? 'bg-neutral-950 text-white' : 'bg-white text-neutral-950'
            }`}
          >
            Hub
          </span>
        </div>
        {withTagline && (
          <span
            className={`font-medium tracking-[0.14em] uppercase mt-1 ${
              isLight ? 'text-neutral-500' : 'text-neutral-400'
            } ${current.tagText}`}
          >
            Engineering The Future
          </span>
        )}
      </div>
    </div>
  );

  if (asLink) {
    return (
      <Link
        href={href}
        aria-label="Dev Hub Home"
        className="rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 focus-visible:ring-offset-2"
      >
        {content}
      </Link>
    );
  }

  return content;
}

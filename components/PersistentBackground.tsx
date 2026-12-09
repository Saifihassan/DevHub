'use client';

import React from 'react';
import { CalmSilkBackground } from '@/components/ui/CalmSilkBackground';
import { NoiseTexture } from '@/components/ui/NoiseTexture';

interface PersistentBackgroundProps {
  overlay?: 'transparent' | 'subtle' | 'translucent' | 'deep';
  className?: string;
}

export default function PersistentBackground({
  overlay = 'subtle',
  className = '',
}: PersistentBackgroundProps) {
  const overlayClasses = {
    transparent: 'bg-transparent',
    subtle: 'bg-black/45',
    translucent: 'bg-black/70',
    deep: 'bg-black/85',
  };

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 -z-30 pointer-events-none overflow-hidden bg-black ${className}`}
    >
      <CalmSilkBackground intensity={0.75} />
      <NoiseTexture frequency={0.7} octaves={3} slope={0.08} noiseOpacity={0.18} />
      <div className={`absolute inset-0 transition-colors duration-500 ${overlayClasses[overlay]}`} />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_25%,#000000_100%)] opacity-90" />
    </div>
  );
}

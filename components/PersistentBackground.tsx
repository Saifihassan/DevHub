'use client';

import React from 'react';
import ThreeBackground from './ThreeBackground';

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
    subtle: 'bg-[#f4f4f5]/10',
    translucent: 'bg-[#f4f4f5]/35',
    deep: 'bg-[#f4f4f5]/55',
  };

  return (
    <div aria-hidden="true" className={`fixed inset-0 -z-30 pointer-events-none ${className}`}>
      <ThreeBackground intensity={overlay === 'transparent' || overlay === 'subtle' ? 'hero' : 'subtle'} />
      <div className={`absolute inset-0 transition-colors duration-500 ${overlayClasses[overlay]}`} />
    </div>
  );
}

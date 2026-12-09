'use client';

import { useId, type ComponentProps } from 'react';
import { cn } from '@/lib/utils';

export interface NoiseTextureProps extends ComponentProps<'svg'> {
  className?: string;
  frequency?: number;
  octaves?: number;
  slope?: number;
  noiseOpacity?: number;
}

export const NoiseTexture = ({
  className,
  frequency = 0.65,
  octaves = 4,
  slope = 0.12,
  noiseOpacity = 0.25,
  ...props
}: NoiseTextureProps) => {
  const filterId = useId();

  return (
    <svg
      aria-hidden="true"
      className={cn(
        'pointer-events-none absolute inset-0 z-0 size-full select-none',
        className
      )}
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <filter id={filterId}>
        <feTurbulence
          type="fractalNoise"
          baseFrequency={frequency}
          numOctaves={octaves}
          stitchTiles="stitch"
        />
        <feColorMatrix type="saturate" values="0" />
        <feComponentTransfer>
          <feFuncR type="linear" slope={slope} />
          <feFuncG type="linear" slope={slope} />
          <feFuncB type="linear" slope={slope} />
        </feComponentTransfer>
      </filter>
      <rect width="100%" height="100%" filter={`url(#${filterId})`} opacity={noiseOpacity} />
    </svg>
  );
};


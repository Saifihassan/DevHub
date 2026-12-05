'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export interface GenericCarouselItem {
  id: string;
  name: string;
  headline: string;
  description: string;
  industryTag: string;
  badge?: string;
  previewImage: string;
  liveUrl: string;
  metrics?: string[];
  clientName?: string;
}

interface Cylinder3DCarouselProps {
  categoryKey: string;
  categoryIndex: string;
  title: string;
  badge: string;
  subtitle: string;
  items: GenericCarouselItem[];
  defaultDirection?: 'left' | 'right';
  actionLabel?: string;
  openInNewTab?: boolean;
  onCardClick?: (item: GenericCarouselItem) => void;
}

export default function Cylinder3DCarousel({
  categoryKey,
  categoryIndex,
  title,
  badge,
  subtitle,
  items,
  defaultDirection = 'left',
  actionLabel = 'Live Site',
  openInNewTab = true,
  onCardClick,
}: Cylinder3DCarouselProps) {
  const router = useRouter();
  const sectionRef = useRef<HTMLElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const itemCount = items.length;

  // React state for spotlight & active center card index
  const [activeCardIndex, setActiveCardIndex] = useState<number>(0);
  const [isDraggingState, setIsDraggingState] = useState<boolean>(false);

  // Physics animation values in refs for 60/120fps GPU performance (zero re-render lag)
  const posRef = useRef<number>(0);
  const targetPosRef = useRef<number>(0);
  const isVisibleRef = useRef<boolean>(true);
  const isHoveredRef = useRef<boolean>(false);
  const isDraggingRef = useRef<boolean>(false);
  const dragStartRef = useRef<{ x: number; pos: number; time: number; hasMoved: boolean }>({
    x: 0,
    pos: 0,
    time: 0,
    hasMoved: false,
  });
  const lastScrollYRef = useRef<number>(0);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Responsive layout values
  const [cardDims, setCardDims] = useState<{ width: number; height: number }>({ width: 380, height: 490 });
  const [spacingX, setSpacingX] = useState<number>(310);
  const [maxVisible, setMaxVisible] = useState<number>(2.5);
  const [depthFactor, setDepthFactor] = useState<number>(110);
  const [angleFactor, setAngleFactor] = useState<number>(26);

  useEffect(() => {
    const updateDimensions = () => {
      const w = window.innerWidth;
      if (w < 420) {
        setCardDims({ width: Math.min(256, w - 72), height: 345 });
        setSpacingX(185);
        setMaxVisible(1.4);
        setDepthFactor(80);
        setAngleFactor(32);
      } else if (w < 640) {
        setCardDims({ width: 275, height: 365 });
        setSpacingX(210);
        setMaxVisible(1.6);
        setDepthFactor(90);
        setAngleFactor(30);
      } else if (w < 1024) {
        setCardDims({ width: 320, height: 430 });
        setSpacingX(260);
        setMaxVisible(2.2);
        setDepthFactor(105);
        setAngleFactor(26);
      } else if (w < 1440) {
        setCardDims({ width: 380, height: 490 });
        setSpacingX(315);
        setMaxVisible(2.7);
        setDepthFactor(120);
        setAngleFactor(24);
      } else {
        setCardDims({ width: 420, height: 530 });
        setSpacingX(360);
        setMaxVisible(3.2);
        setDepthFactor(130);
        setAngleFactor(22);
      }
    };

    updateDimensions();
    window.addEventListener('resize', updateDimensions);
    return () => window.removeEventListener('resize', updateDimensions);
  }, []);

  // 1. Intersection Observer for zero-cost viewport checking
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          isVisibleRef.current = entry.isIntersecting;
        });
      },
      { rootMargin: '200px 0px' }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }
    return () => observer.disconnect();
  }, []);

  // 2. Passive scroll listener target accumulator
  useEffect(() => {
    lastScrollYRef.current = window.scrollY;

    const handleScroll = () => {
      if (!isVisibleRef.current || isDraggingRef.current) return;
      const currentScrollY = window.scrollY;
      const deltaY = currentScrollY - lastScrollYRef.current;
      lastScrollYRef.current = currentScrollY;

      const scrollFactor = defaultDirection === 'left' ? 0.0016 : -0.0016;
      targetPosRef.current += deltaY * scrollFactor;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [defaultDirection]);

  // 3. 60/120 FPS LERP animation loop (Pure GPU transforms, NO accordion squeezing)
  useEffect(() => {
    let animId: number;
    let lastActiveIdx = -1;

    const driftSpeed = defaultDirection === 'left' ? 0.0015 : -0.0015;

    const tick = () => {
      if (isVisibleRef.current && !isDraggingRef.current && !isHoveredRef.current) {
        targetPosRef.current += driftSpeed;
      }

      // Smooth LERP interpolation
      const diffPos = targetPosRef.current - posRef.current;
      const lerpFactor = isDraggingRef.current ? 0.4 : 0.09;
      posRef.current += diffPos * lerpFactor;

      const currentPos = posRef.current;

      // Active card index
      let normalizedIndex = Math.round(currentPos) % itemCount;
      if (normalizedIndex < 0) normalizedIndex += itemCount;

      if (normalizedIndex !== lastActiveIdx) {
        lastActiveIdx = normalizedIndex;
        setActiveCardIndex(normalizedIndex);
      }

      // Position each card relative to currentPos
      for (let i = 0; i < itemCount; i++) {
        const cardEl = cardRefs.current[i];
        if (!cardEl) continue;

        let diff = i - currentPos;
        while (diff > itemCount / 2) diff -= itemCount;
        while (diff < -itemCount / 2) diff += itemCount;

        const absDiff = Math.abs(diff);

        if (absDiff > maxVisible) {
          cardEl.style.display = 'none';
          cardEl.style.opacity = '0';
          cardEl.style.pointerEvents = 'none';
          continue;
        }

        cardEl.style.display = 'block';

        const sign = Math.sign(diff);
        const x = diff * spacingX;
        const z = -Math.pow(absDiff, 1.25) * depthFactor;
        const rotY = -sign * Math.min(38, Math.pow(absDiff, 0.85) * angleFactor);
        const scale = Math.max(0.72, 1 - absDiff * 0.12);
        const opacity = Math.max(0, 1 - absDiff * 0.35);
        const blur = absDiff > 0.65 ? `${Math.min(5, (absDiff - 0.65) * 3)}px` : '0px';
        const zIndex = Math.round(100 - absDiff * 20);

        cardEl.style.transform = `translate3d(${x}px, 0, ${z}px) rotateY(${rotY}deg) scale(${scale})`;
        cardEl.style.opacity = `${opacity}`;
        cardEl.style.filter = blur !== '0px' ? `blur(${blur})` : 'none';
        cardEl.style.zIndex = `${zIndex}`;
        cardEl.style.visibility = opacity > 0.02 ? 'visible' : 'hidden';
        cardEl.style.pointerEvents = 'auto';
      }

      animId = requestAnimationFrame(tick);
    };

    animId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animId);
  }, [angleFactor, defaultDirection, depthFactor, itemCount, maxVisible, spacingX]);

  // 4. Mouse / Touch event handlers
  const handlePointerDown = (clientX: number) => {
    isDraggingRef.current = true;
    setIsDraggingState(true);
    dragStartRef.current = {
      x: clientX,
      pos: targetPosRef.current,
      time: performance.now(),
      hasMoved: false,
    };
  };

  const handlePointerMove = (clientX: number) => {
    if (!isDraggingRef.current) return;
    const deltaX = clientX - dragStartRef.current.x;

    if (Math.abs(deltaX) > 5) {
      dragStartRef.current.hasMoved = true;
    }

    targetPosRef.current = dragStartRef.current.pos - deltaX / (spacingX * 0.95);
  };

  const handlePointerUp = () => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    setIsDraggingState(false);

    if (dragStartRef.current.hasMoved) {
      targetPosRef.current = Math.round(targetPosRef.current);
    }
  };

  const handleWheel = (e: React.WheelEvent) => {
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY) || e.shiftKey) {
      e.preventDefault();
      const delta = (e.deltaX || e.deltaY) * 0.003;
      targetPosRef.current += delta;
    }
  };

  const stepRotation = (dir: 'prev' | 'next') => {
    if (dir === 'next') {
      targetPosRef.current = Math.round(targetPosRef.current) + 1;
    } else {
      targetPosRef.current = Math.round(targetPosRef.current) - 1;
    }
  };

  const handleCardClick = (index: number, item: GenericCarouselItem) => {
    if (dragStartRef.current.hasMoved) return;

    const currentCenter = Math.round(posRef.current);
    let diff = index - currentCenter;
    while (diff > itemCount / 2) diff -= itemCount;
    while (diff < -itemCount / 2) diff += itemCount;

    if (Math.abs(diff) < 0.35) {
      if (onCardClick) {
        onCardClick(item);
        return;
      }

      if (openInNewTab) {
        window.open(item.liveUrl, '_blank', 'noopener,noreferrer');
      } else {
        router.push(item.liveUrl);
      }
    } else {
      targetPosRef.current = Math.round(posRef.current) + diff;
    }
  };

  const activeItem = items[activeCardIndex] || items[0];

  return (
    <section
      ref={sectionRef}
      id={`${categoryKey}-carousel`}
      className="relative py-12 sm:py-16 bg-transparent text-neutral-950 overflow-hidden border-b border-black/10 select-none"
      onMouseEnter={() => {
        isHoveredRef.current = true;
      }}
      onMouseLeave={() => {
        isHoveredRef.current = false;
        if (isDraggingRef.current) handlePointerUp();
      }}
    >
      {/* Category Section Header */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 mb-6 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 border-b border-black/10">
          <div className="min-w-0">
            <p className="text-xs font-mono uppercase tracking-[0.14em] text-neutral-500">
              {categoryIndex} ({itemCount} items)
            </p>
            <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-neutral-950 mt-1 text-balance">
              {title}
            </h2>
            <p className="text-neutral-600 text-xs sm:text-sm mt-1.5 max-w-2xl leading-relaxed line-clamp-2 sm:line-clamp-none">
              {subtitle}
            </p>
          </div>

          <div className="flex items-center justify-between sm:justify-start gap-2.5 w-full sm:w-auto flex-shrink-0">
            <span className="hidden sm:inline text-xs text-neutral-500 mr-1">
              Drag or use arrows
            </span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => stepRotation('prev')}
                aria-label="Previous item"
                className="w-9 h-9 rounded-xl bg-white/80 backdrop-blur-md border border-black/15 text-neutral-800 hover:bg-white transition-colors flex items-center justify-center text-sm active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950"
              >
                <span aria-hidden="true">←</span>
              </button>
              <button
                type="button"
                onClick={() => stepRotation('next')}
                aria-label="Next item"
                className="w-9 h-9 rounded-xl bg-white/80 backdrop-blur-md border border-black/15 text-neutral-800 hover:bg-white transition-colors flex items-center justify-center text-sm active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950"
              >
                <span aria-hidden="true">→</span>
              </button>
            </div>
            {openInNewTab ? (
              <a
                href={activeItem?.liveUrl || '/'}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-xl bg-neutral-950 hover:bg-neutral-800 text-white font-semibold text-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950"
              >
                {actionLabel}
              </a>
            ) : (
              <Link
                href={activeItem?.liveUrl || '/'}
                className="px-4 py-2 rounded-xl bg-neutral-950 hover:bg-neutral-800 text-white font-semibold text-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950"
              >
                {actionLabel}
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* 3D Viewport */}
      <div
        ref={containerRef}
        className={`relative w-full h-[385px] sm:h-[500px] lg:h-[560px] flex items-center justify-center overflow-hidden ${
          isDraggingState ? 'cursor-grabbing' : 'cursor-grab'
        }`}
        style={{
          perspective: '1200px',
          perspectiveOrigin: '50% 50%',
          touchAction: 'pan-y',
        }}
        onWheel={handleWheel}
        onMouseDown={(e) => handlePointerDown(e.clientX)}
        onMouseMove={(e) => handlePointerMove(e.clientX)}
        onMouseUp={handlePointerUp}
        onTouchStart={(e) => handlePointerDown(e.touches[0].clientX)}
        onTouchMove={(e) => handlePointerMove(e.touches[0].clientX)}
        onTouchEnd={handlePointerUp}
      >
        <div
          className="relative w-full h-full flex items-center justify-center"
          style={{ transformStyle: 'preserve-3d' }}
        >
          {items.map((item, i) => {
            return (
              <div
                key={item.id}
                ref={(el) => {
                  cardRefs.current[i] = el;
                }}
                className="absolute group"
                style={{
                  width: `${cardDims.width}px`,
                  height: `${cardDims.height}px`,
                  left: `calc(50% - ${cardDims.width / 2}px)`,
                  top: `calc(50% - ${cardDims.height / 2}px)`,
                  transformStyle: 'preserve-3d',
                  willChange: 'transform, opacity, filter',
                  backfaceVisibility: 'hidden',
                }}
              >
                <button
                  type="button"
                  onClick={() => handleCardClick(i, item)}
                  className="w-full h-full text-left rounded-2xl overflow-hidden bg-white/85 backdrop-blur-xl border border-black/15 hover:border-black transition-colors duration-200 relative flex flex-col justify-between shadow-xl shadow-black/10 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950"
                >
                  <div className="relative w-full h-[58%] overflow-hidden bg-neutral-100 border-b border-black/10">
                    <img
                      src={item.previewImage}
                      alt={item.name}
                      width={640}
                      height={400}
                      className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>

                  <div className="flex-1 p-4 bg-white/80 flex flex-col justify-between min-w-0 w-full">
                    <div className="min-w-0">
                      <p className="text-[11px] font-mono text-neutral-500 mb-0.5 truncate">
                        {item.industryTag}
                      </p>
                      <h3 className="text-sm sm:text-base font-semibold text-neutral-950 leading-snug line-clamp-1">
                        {item.name}
                      </h3>
                      <p className="text-xs text-neutral-600 line-clamp-2 mt-1 leading-relaxed">
                        {item.headline}
                      </p>
                    </div>

                    <div className="mt-2 pt-2 border-t border-black/8 flex items-center justify-between text-[11px]">
                      <span className="text-neutral-500 truncate max-w-[60%]">
                        {item.clientName ? item.clientName : '48h Launch'}
                      </span>
                      <span className="font-semibold text-neutral-950 group-hover:underline underline-offset-4 flex-shrink-0">
                        {actionLabel}
                      </span>
                    </div>
                  </div>
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Active Spotlight Row */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 mt-4 relative z-10">
        <div className="p-4 rounded-2xl glass-light flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0 flex-1">
            <span className="px-2.5 py-1 rounded-lg bg-neutral-950 text-white font-mono text-xs font-medium tabular-nums flex-shrink-0">
              {String(activeCardIndex + 1).padStart(2, '0')} / {String(itemCount).padStart(2, '0')}
            </span>
            <div className="min-w-0 flex-1">
              <h4 className="text-sm font-semibold text-neutral-950 truncate">
                {activeItem?.name}
              </h4>
              <p className="text-xs text-neutral-600 truncate">
                {activeItem?.description}
              </p>
            </div>
          </div>

          {openInNewTab ? (
            <a
              href={activeItem?.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto text-center px-4 py-2.5 sm:py-2 rounded-xl bg-neutral-950 hover:bg-neutral-800 text-white font-medium text-xs transition-colors flex-shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950"
            >
              {actionLabel}
            </a>
          ) : (
            <Link
              href={activeItem?.liveUrl || '/'}
              className="w-full sm:w-auto text-center px-4 py-2.5 sm:py-2 rounded-xl bg-neutral-950 hover:bg-neutral-800 text-white font-medium text-xs transition-colors flex-shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950"
            >
              {actionLabel}
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}

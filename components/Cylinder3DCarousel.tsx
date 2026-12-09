'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { GlareHover } from '@/components/ui/GlareHover';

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
  title,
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
  const [activeCardIndex, setActiveCardIndex] = useState<number>(0);
  const [isDraggingState, setIsDraggingState] = useState<boolean>(false);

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

  const [cardDims, setCardDims] = useState<{ width: number; height: number }>({ width: 380, height: 480 });
  const [spacingX, setSpacingX] = useState<number>(315);
  const [maxVisible, setMaxVisible] = useState<number>(2.7);
  const [depthFactor, setDepthFactor] = useState<number>(120);
  const [angleFactor, setAngleFactor] = useState<number>(24);

  useEffect(() => {
    const updateDimensions = () => {
      const w = window.innerWidth;
      if (w < 420) {
        setCardDims({ width: 256, height: 360 });
        setSpacingX(185);
        setMaxVisible(1.4);
        setDepthFactor(85);
        setAngleFactor(32);
      } else if (w < 640) {
        setCardDims({ width: 280, height: 385 });
        setSpacingX(215);
        setMaxVisible(1.6);
        setDepthFactor(95);
        setAngleFactor(30);
      } else if (w < 1024) {
        setCardDims({ width: 320, height: 430 });
        setSpacingX(260);
        setMaxVisible(2.2);
        setDepthFactor(105);
        setAngleFactor(26);
      } else if (w < 1440) {
        setCardDims({ width: 380, height: 480 });
        setSpacingX(315);
        setMaxVisible(2.7);
        setDepthFactor(120);
        setAngleFactor(24);
      } else {
        setCardDims({ width: 410, height: 510 });
        setSpacingX(350);
        setMaxVisible(3.1);
        setDepthFactor(130);
        setAngleFactor(22);
      }
    };

    updateDimensions();
    window.addEventListener('resize', updateDimensions);
    return () => window.removeEventListener('resize', updateDimensions);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          isVisibleRef.current = entry.isIntersecting;
        });
      },
      { rootMargin: '200px 0px' }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    lastScrollYRef.current = window.scrollY;
    const handleScroll = () => {
      if (!isVisibleRef.current || isDraggingRef.current) return;
      const currentScrollY = window.scrollY;
      const deltaY = currentScrollY - lastScrollYRef.current;
      lastScrollYRef.current = currentScrollY;
      const scrollFactor = defaultDirection === 'left' ? 0.0014 : -0.0014;
      targetPosRef.current += deltaY * scrollFactor;
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [defaultDirection]);

  useEffect(() => {
    let animId: number;
    let lastActiveIdx = -1;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const driftSpeed = defaultDirection === 'left' ? 0.0013 : -0.0013;

    const tick = () => {
      if (
        !mq.matches &&
        isVisibleRef.current &&
        !isDraggingRef.current &&
        !isHoveredRef.current
      ) {
        targetPosRef.current += driftSpeed;
      }

      const diffPos = targetPosRef.current - posRef.current;
      const lerpFactor = isDraggingRef.current ? 0.42 : 0.095;
      posRef.current += diffPos * lerpFactor;

      const currentPos = posRef.current;
      let normalizedIndex = Math.round(currentPos) % itemCount;
      if (normalizedIndex < 0) normalizedIndex += itemCount;

      if (normalizedIndex !== lastActiveIdx) {
        lastActiveIdx = normalizedIndex;
        setActiveCardIndex(normalizedIndex);
      }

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
        const scale = Math.max(0.74, 1 - absDiff * 0.12);
        const opacity = Math.max(0, 1 - absDiff * 0.34);
        const blur = absDiff > 0.7 ? `${Math.min(4, (absDiff - 0.7) * 2.5)}px` : '0px';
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
    if (Math.abs(deltaX) > 5) dragStartRef.current.hasMoved = true;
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
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') stepRotation('next');
        if (e.key === 'ArrowLeft') stepRotation('prev');
      }}
      className="relative py-12 sm:py-20 bg-transparent text-white overflow-hidden border-b border-white/[0.08] select-none focus:outline-none"
      onMouseEnter={() => {
        isHoveredRef.current = true;
      }}
      onMouseLeave={() => {
        isHoveredRef.current = false;
        if (isDraggingRef.current) handlePointerUp();
      }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mb-6 sm:mb-8 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 border-b border-white/[0.08]">
          <div>
            <h2 className="text-xl sm:text-2xl font-semibold tracking-[-0.02em] text-white">
              {title}
            </h2>
            <p className="text-zinc-400 text-xs sm:text-sm mt-1.5 max-w-2xl leading-relaxed">
              {subtitle}
            </p>
          </div>

          <div className="flex items-center justify-between sm:justify-start gap-2.5 w-full sm:w-auto">
            <span className="hidden md:inline-block text-[11px] text-zinc-500 mr-1">
              Drag or ← / →
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => stepRotation('prev')}
                aria-label="Previous item"
                className="w-10 h-10 rounded-full bg-black border border-white/15 text-white hover:border-white/50 transition-colors flex items-center justify-center cursor-pointer"
              >
                ←
              </button>
              <button
                type="button"
                onClick={() => stepRotation('next')}
                aria-label="Next item"
                className="w-10 h-10 rounded-full bg-black border border-white/15 text-white hover:border-white/50 transition-colors flex items-center justify-center cursor-pointer"
              >
                →
              </button>
            </div>
            {openInNewTab ? (
              <a
                href={activeItem?.liveUrl || '/'}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded-full bg-white hover:bg-zinc-200 text-black font-semibold text-xs transition-colors inline-flex items-center gap-1.5"
              >
                <span>{actionLabel}</span>
                <span>↗</span>
              </a>
            ) : (
              <Link
                href={activeItem?.liveUrl || '/'}
                className="px-5 py-2.5 rounded-full bg-white hover:bg-zinc-200 text-black font-semibold text-xs transition-colors inline-flex items-center gap-1.5"
              >
                <span>{actionLabel}</span>
                <span>→</span>
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* 3D Stage */}
      <div
        ref={containerRef}
        className={`relative w-full h-[430px] sm:h-[520px] lg:h-[580px] flex items-center justify-center overflow-hidden ${
          isDraggingState ? 'cursor-grabbing' : 'cursor-grab'
        }`}
        style={{
          perspective: '1250px',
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
        <div className="absolute top-1/2 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent pointer-events-none" />

        <div
          className="relative w-full h-full flex items-center justify-center"
          style={{ transformStyle: 'preserve-3d' }}
        >
          {items.map((item, i) => {
            const isCenter = i === activeCardIndex;
            return (
              <div
                key={item.id}
                ref={(el) => {
                  cardRefs.current[i] = el;
                }}
                className="absolute group cursor-pointer"
                style={{
                  width: `${cardDims.width}px`,
                  height: `${cardDims.height}px`,
                  left: `calc(50% - ${cardDims.width / 2}px)`,
                  top: `calc(50% - ${cardDims.height / 2}px)`,
                  transformStyle: 'preserve-3d',
                  willChange: 'transform, opacity, filter',
                  backfaceVisibility: 'hidden',
                }}
                onClick={() => handleCardClick(i, item)}
              >
                <GlareHover
                  color="#FFFFFF"
                  opacity={0.08}
                  className={`w-full h-full rounded-2xl bg-[#070707] border transition-colors duration-200 relative flex flex-col justify-between shadow-2xl ${
                    isCenter ? 'border-white/45' : 'border-white/12 hover:border-white/30'
                  }`}
                >

                  <div className="relative w-full h-full overflow-hidden bg-black">
                    <img
                      src={item.previewImage}
                      alt={item.name}
                      className="w-full h-full object-cover object-top grayscale-[35%] contrast-105 transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/45 to-transparent" />
                  </div>

                  <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between pointer-events-none z-10">
                    <span className="px-2.5 py-1 rounded-full text-[11px] font-medium bg-black/85 text-white border border-white/15 backdrop-blur-md truncate max-w-[72%]">
                      {item.badge || item.industryTag}
                    </span>
                    <span className="w-7 h-7 rounded-full bg-white text-black flex items-center justify-center text-xs font-bold opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
                      {openInNewTab ? '↗' : '→'}
                    </span>
                  </div>

                  <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-5 bg-gradient-to-t from-black via-black/95 to-transparent z-10">
                    <p className="text-[11px] text-zinc-400 mb-1 truncate">
                      {item.industryTag}
                    </p>
                    <h3 className="text-base font-semibold text-white leading-tight line-clamp-1">
                      {item.name}
                    </h3>
                    <p className="text-xs text-zinc-400 line-clamp-2 mt-1 leading-relaxed">
                      {item.headline}
                    </p>

                    <div className="mt-3 flex items-center justify-between pt-2.5 border-t border-white/10">
                      <span className="text-[11px] text-zinc-500 truncate max-w-[65%]">
                        {item.clientName ? item.clientName : '48h turnkey launch'}
                      </span>
                      <span className="text-xs font-semibold text-white inline-flex items-center gap-1 flex-shrink-0">
                        {actionLabel} <span>{openInNewTab ? '↗' : '→'}</span>
                      </span>
                    </div>
                  </div>
                </GlareHover>
              </div>
            );
          })}
        </div>
      </div>

      {/* Active Item Spotlight Strip */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-5 relative z-10">
        <div className="p-4 sm:p-5 rounded-2xl bg-[#070707]/90 border border-white/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 backdrop-blur-md">
          <div className="flex items-center gap-3.5 w-full md:w-auto">
            <div className="w-10 h-10 rounded-xl bg-white/10 border border-white/20 text-white flex items-center justify-center text-xs font-semibold tabular-nums shrink-0">
              {String(activeCardIndex + 1).padStart(2, '0')}
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2 text-[11px]">
                <span className="text-zinc-300 truncate">{activeItem?.industryTag}</span>
                <span className="text-zinc-600">·</span>
                <span className="text-zinc-500 tabular-nums shrink-0">
                  {activeCardIndex + 1} / {itemCount}
                </span>
              </div>
              <h3 className="text-sm sm:text-base font-semibold text-white mt-0.5 truncate">
                {activeItem?.name}
              </h3>
            </div>
          </div>

          <div className="flex items-center gap-4 w-full md:w-auto justify-between md:justify-end pt-2 md:pt-0 border-t border-white/[0.08] md:border-0">
            <p className="hidden lg:block text-xs text-zinc-400 max-w-md line-clamp-1">
              {activeItem?.description}
            </p>
            {openInNewTab ? (
              <a
                href={activeItem?.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-4 py-2 rounded-xl bg-black border border-white/20 hover:bg-white hover:text-black text-white font-semibold text-xs transition-colors inline-flex items-center justify-center gap-1.5"
              >
                <span>{actionLabel}</span>
                <span>↗</span>
              </a>
            ) : (
              <Link
                href={activeItem?.liveUrl || '/'}
                className="w-full sm:w-auto px-4 py-2 rounded-xl bg-black border border-white/20 hover:bg-white hover:text-black text-white font-semibold text-xs transition-colors inline-flex items-center justify-center gap-1.5"
              >
                <span>{actionLabel}</span>
                <span>→</span>
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

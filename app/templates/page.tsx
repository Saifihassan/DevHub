'use client';

import React, { useState, useEffect, useMemo, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import PersistentBackground from '@/components/PersistentBackground';
import Cylinder3DCarousel from '@/components/Cylinder3DCarousel';
import ConsultationSection from '@/components/ConsultationSection';
import Footer from '@/components/Footer';
import { ALL_TEMPLATES, CATEGORIES_CONFIG, TemplateItem } from '@/data/showcaseTemplates';
import {
  GridIcon,
  CartIcon,
  StoreIcon,
  TerminalIcon,
  BrainIcon,
  UtensilsIcon,
  SearchIcon,
  ExternalLinkIcon,
  WhatsAppIcon,
} from '@/components/icons';

function TemplatesContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const rawCat = searchParams.get('cat') || 'all';

  const [activeCategory, setActiveCategory] = useState<string>(rawCat);
  const [searchQuery, setSearchQuery] = useState<string>('');

  useEffect(() => {
    if (rawCat) {
      setActiveCategory(rawCat);
    }
  }, [rawCat]);

  const handleCategoryChange = (catId: string) => {
    setActiveCategory(catId);
    router.replace(`/templates?cat=${catId}`, { scroll: false });
  };

  const hospitalityTemplates = useMemo(
    () =>
      ALL_TEMPLATES.filter(
        (t) =>
          t.paletteType === 'restaurant' ||
          t.paletteType === 'cafe' ||
          t.subCategory.toLowerCase().includes('dining') ||
          t.subCategory.toLowerCase().includes('hospitality') ||
          t.name.toLowerCase().includes('dining') ||
          t.name.toLowerCase().includes('bistro')
      ),
    []
  );

  const currentCategoryTemplates = useMemo(() => {
    if (activeCategory === 'all') return ALL_TEMPLATES;
    if (activeCategory === 'hospitality') return hospitalityTemplates;
    return ALL_TEMPLATES.filter((t) => t.category === activeCategory);
  }, [activeCategory, hospitalityTemplates]);

  const searchedTemplates = useMemo(() => {
    if (!searchQuery.trim()) return currentCategoryTemplates;
    const q = searchQuery.toLowerCase();
    return currentCategoryTemplates.filter(
      (t) =>
        t.name.toLowerCase().includes(q) ||
        t.headline.toLowerCase().includes(q) ||
        t.description.toLowerCase().includes(q) ||
        t.industryTag.toLowerCase().includes(q) ||
        t.subCategory.toLowerCase().includes(q)
    );
  }, [currentCategoryTemplates, searchQuery]);

  const getCategoryIcon = (id: string) => {
    switch (id) {
      case 'ecom':
        return <CartIcon size={14} aria-hidden="true" />;
      case 'local':
        return <StoreIcon size={14} aria-hidden="true" />;
      case 'software':
        return <TerminalIcon size={14} aria-hidden="true" />;
      case 'ai':
        return <BrainIcon size={14} aria-hidden="true" />;
      case 'hospitality':
        return <UtensilsIcon size={14} aria-hidden="true" />;
      default:
        return <GridIcon size={14} aria-hidden="true" />;
    }
  };

  return (
    <div className="relative min-h-screen bg-transparent text-neutral-950 font-sans selection:bg-neutral-950 selection:text-white">
      <PersistentBackground overlay="subtle" />
      <Navbar />

      <main id="main-content">
        {/* Glassmorphic Header */}
        <section className="relative z-10 pt-10 sm:pt-14 pb-8 px-4 sm:px-6 border-b border-black/10 bg-white/55 backdrop-blur-xl">
          <div className="max-w-6xl mx-auto">
            <div className="max-w-2xl">
              <p className="text-xs font-mono uppercase tracking-[0.14em] text-neutral-500">
                Ready-Made Design Catalog
              </p>
              <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-950 mt-1.5 text-balance">
                Browse 6 flagship layouts across stores, local businesses, dining, software, and AI
              </h1>
              <p className="text-sm text-neutral-600 mt-2.5 leading-relaxed">
                Open any design to test it live. Once you pick one, we add your brand logo, products, prices, and domain within 48 hours.
              </p>
            </div>

            <div id="templates-catalog" className="mt-8 space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="relative flex-1 max-w-md">
                  <label htmlFor="template-search" className="sr-only">
                    Search ready designs
                  </label>
                  <SearchIcon
                    size={15}
                    aria-hidden="true"
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400"
                  />
                  <input
                    id="template-search"
                    name="search"
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search clothing, restaurant, salon, clinic, AI…"
                    className="w-full pl-9 pr-12 py-2.5 rounded-xl bg-white/85 backdrop-blur-md border border-black/15 text-xs sm:text-sm text-neutral-950 placeholder:text-neutral-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 transition-colors"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      aria-label="Clear search"
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-neutral-500 hover:text-black px-1"
                    >
                      Clear
                    </button>
                  )}
                </div>

                <div className="text-xs text-neutral-600 tabular-nums">
                  Showing <strong className="text-neutral-950">{searchedTemplates.length}</strong> designs
                </div>
              </div>

              <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1 sm:flex-wrap">
                {CATEGORIES_CONFIG.map((cat) => {
                  const isActive = activeCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => handleCategoryChange(cat.id)}
                      className={`flex-shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-medium transition-all active:scale-95 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 ${
                        isActive
                          ? 'bg-neutral-950 text-white shadow-sm'
                          : 'bg-white/80 backdrop-blur-md text-neutral-800 hover:bg-white border border-black/10'
                      }`}
                    >
                      <span>{getCategoryIcon(cat.id)}</span>
                      <span>{cat.name}</span>
                      <span
                        className={`text-[11px] tabular-nums ${
                          isActive ? 'text-white/75' : 'text-neutral-400'
                        }`}
                      >
                        ({cat.count})
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Single Sleek 3D Carousel over the 6 Active Flagships when browsing All */}
        {!searchQuery && activeCategory === 'all' && (
          <div className="relative z-10 bg-white/35 backdrop-blur-sm">
            <Cylinder3DCarousel
              categoryKey="flagships"
              categoryIndex="Curated Collection"
              title="6 Flagship Industry Templates"
              badge="Interactive 3D"
              subtitle="One high-craft template for every core business category—drag or click to test any live demo."
              items={ALL_TEMPLATES}
              defaultDirection="left"
              actionLabel="Live Demo"
              openInNewTab={true}
            />
          </div>
        )}

        {/* Glass Catalog Grid */}
        <section className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8 pb-4 border-b border-black/10">
            <div>
              <h2 className="text-xl sm:text-2xl font-semibold text-neutral-950">
                {CATEGORIES_CONFIG.find((c) => c.id === activeCategory)?.name || 'All Ready Designs'}
              </h2>
            </div>
            <Link
              href="/projects"
              className="text-xs font-semibold text-neutral-900 hover:underline underline-offset-4"
            >
              View live client websites
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {searchedTemplates.map((template: TemplateItem) => (
              <div
                key={template.id}
                className="group rounded-2xl glass-light hover:border-black/30 transition-[border-color,transform] flex flex-col justify-between overflow-hidden"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-neutral-100 border-b border-black/8">
                  <img
                    src={template.previewImage}
                    alt={template.name}
                    width={640}
                    height={400}
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <span className="absolute bottom-2 right-2 text-[11px] font-mono text-white bg-neutral-950/85 backdrop-blur-md px-2 py-0.5 rounded-md tabular-nums">
                    {template.turnaroundDays}d launch
                  </span>
                </div>

                <div className="p-4 flex-1 flex flex-col justify-between min-w-0">
                  <div className="min-w-0">
                    <p className="text-[11px] font-mono text-neutral-500 mb-0.5 truncate">
                      {template.industryTag}
                    </p>
                    <h3 className="text-sm font-semibold text-neutral-950 line-clamp-1">
                      {template.name}
                    </h3>
                    <p className="text-xs text-neutral-600 mt-1 line-clamp-2 leading-relaxed">
                      {template.headline}
                    </p>
                  </div>

                  <div className="mt-3 pt-3 border-t border-black/8 flex flex-wrap gap-1.5">
                    {template.features.slice(0, 2).map((feat, i) => (
                      <span
                        key={i}
                        className="text-[11px] text-neutral-700 bg-white/80 border border-black/10 px-2 py-0.5 rounded-md truncate max-w-full"
                      >
                        {feat}
                      </span>
                    ))}
                  </div>

                  <div className="mt-4 pt-3 border-t border-black/8 flex items-center gap-2">
                    <a
                      href={template.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 py-2 px-3 rounded-xl bg-neutral-950 hover:bg-neutral-800 text-white text-xs font-semibold text-center transition-colors inline-flex items-center justify-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950"
                    >
                      <span>Live Demo</span>
                      <ExternalLinkIcon size={12} aria-hidden="true" />
                    </a>
                    <a
                      href={`https://wa.me/916395092413?text=Hi%20Dev%20Hub!%20I%20am%20interested%20in%20launching%20the%20${encodeURIComponent(
                        template.name
                      )}%20website%20for%20my%20business.`}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Ask about ${template.name} on WhatsApp`}
                      className="p-2 rounded-xl bg-white/80 hover:bg-white text-neutral-900 border border-black/15 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950"
                    >
                      <WhatsAppIcon size={15} aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {searchedTemplates.length === 0 && (
            <div className="text-center py-12 glass-light rounded-2xl px-4 mt-4">
              <p className="text-neutral-600 text-sm">
                No designs matched &ldquo;{searchQuery}&rdquo;.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setActiveCategory('all');
                }}
                className="mt-3 px-4 py-2 rounded-xl bg-neutral-950 text-white text-xs font-semibold cursor-pointer"
              >
                Reset filters
              </button>
            </div>
          )}
        </section>

        <ConsultationSection
          id="template-consultation"
          badge="Custom Setup in 48 Hours"
          title="Need a layout customized for your brand?"
          subtitle="Tell us which design you liked or describe your business briefly. We will send your custom plan."
          sourceLabel="Templates Page Consultation Form"
        />
      </main>

      <Footer />
    </div>
  );
}

export default function TemplatesPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#f4f4f5] text-neutral-600 flex items-center justify-center text-sm">
          Loading designs…
        </div>
      }
    >
      <TemplatesContent />
    </Suspense>
  );
}

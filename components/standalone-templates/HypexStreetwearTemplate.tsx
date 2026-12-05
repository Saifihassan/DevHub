'use client';

import React, { useState, useMemo, useEffect } from 'react';
import Link from 'next/link';

interface DropProduct {
  id: string;
  title: string;
  category: 'Tops' | 'Outerwear' | 'Bottoms';
  edition: string;
  priceUsd: number;
  priceInr: number;
  specs: string;
  image: string;
  sizes: string[];
}

interface BagEntry {
  product: DropProduct;
  size: string;
  qty: number;
}

const DROPS: DropProduct[] = [
  {
    id: 'drop-01',
    title: 'Heavy Boxy Hoodie — Slate 004',
    category: 'Tops',
    edition: 'Run 004 · 65 left',
    priceUsd: 150,
    priceInr: 12499,
    specs: '500 GSM French Terry · Dropped Shoulder',
    image:
      'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&w=900&q=80',
    sizes: ['S', 'M', 'L', 'XL'],
  },
  {
    id: 'drop-02',
    title: 'Articulated Ripstop Cargo',
    category: 'Bottoms',
    edition: 'Archive · 42 left',
    priceUsd: 135,
    priceInr: 10999,
    specs: 'Water-Repellent Nylon · 6 Utility Pockets',
    image:
      'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=900&q=80',
    sizes: ['28', '30', '32', '34'],
  },
  {
    id: 'drop-03',
    title: 'Modular Shell Down Jacket',
    category: 'Outerwear',
    edition: 'Capsule · 18 left',
    priceUsd: 240,
    priceInr: 19800,
    specs: 'Storm-Sealed Zips · Detachable Sleeves',
    image:
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=80',
    sizes: ['M', 'L', 'XL'],
  },
  {
    id: 'drop-04',
    title: 'Washed Heavyweight Box Tee',
    category: 'Tops',
    edition: 'Core · Open Stock',
    priceUsd: 70,
    priceInr: 5750,
    specs: '320 GSM Combed Cotton · Garment Dyed',
    image:
      'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=80',
    sizes: ['S', 'M', 'L', 'XL'],
  },
];

const LOOKBOOK = [
  {
    title: '01 / Concrete Volume',
    note: 'Structured 500 GSM French terry silhouette designed for layered street tailoring.',
    image:
      'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: '02 / Utility Silhouette',
    note: 'Tapered articulated ripstop trousers built with matte anodized hardware.',
    image:
      'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: '03 / Monochrome Storm',
    note: 'Detachable technical outer shell balancing clean proportions and warmth.',
    image:
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1200&q=80',
  },
];

export function HypexStreetwearTemplate() {
  const [activeFilter, setActiveFilter] = useState<'All' | 'Tops' | 'Outerwear' | 'Bottoms'>('All');
  const [selectedSizes, setSelectedSizes] = useState<Record<string, string>>({
    'drop-01': 'L',
    'drop-02': '32',
    'drop-03': 'L',
    'drop-04': 'M',
  });
  const [bag, setBag] = useState<BagEntry[]>([
    { product: DROPS[0], size: 'L', qty: 1 },
  ]);
  const [bagOpen, setBagOpen] = useState(false);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
  const [lookIndex, setLookIndex] = useState(0);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setBagOpen(false);
        setSizeGuideOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const filteredDrops = useMemo(() => {
    if (activeFilter === 'All') return DROPS;
    return DROPS.filter((d) => d.category === activeFilter);
  }, [activeFilter]);

  const bagCount = useMemo(() => bag.reduce((acc, item) => acc + item.qty, 0), [bag]);
  const bagSubtotalUsd = useMemo(
    () => bag.reduce((acc, item) => acc + item.product.priceUsd * item.qty, 0),
    [bag]
  );

  const addToBag = (product: DropProduct) => {
    const size = selectedSizes[product.id] || product.sizes[0];
    setBag((prev) => {
      const idx = prev.findIndex((i) => i.product.id === product.id && i.size === size);
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = { ...next[idx], qty: next[idx].qty + 1 };
        return next;
      }
      return [...prev, { product, size, qty: 1 }];
    });
    setToast(`${product.title} (${size}) added to bag.`);
    setTimeout(() => setToast(null), 2600);
  };

  const updateQty = (productId: string, size: string, delta: number) => {
    setBag((prev) =>
      prev
        .map((item) =>
          item.product.id === productId && item.size === size
            ? { ...item, qty: item.qty + delta }
            : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  const whatsappOrderText = useMemo(() => {
    if (bag.length === 0) return 'Hi HYPEX Store, I want to inquire about Drop 004.';
    const lines = bag.map(
      (i) => `- ${i.product.title} (Size ${i.size}) x${i.qty} — $${i.product.priceUsd * i.qty}`
    );
    return `Hi! I want to order from HYPEX Studio:\n${lines.join('\n')}\nTotal: $${bagSubtotalUsd}`;
  }, [bag, bagSubtotalUsd]);

  return (
    <div className="min-h-screen bg-[#fafafa] text-neutral-950 font-sans selection:bg-neutral-950 selection:text-white">
      <a
        href="#catalog"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-neutral-950 focus:text-white focus:rounded-lg focus:text-xs"
      >
        Skip to collection
      </a>

      {/* Clean Announcement Utility */}
      <div className="bg-neutral-950 text-white text-xs">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-9 flex items-center justify-between gap-4">
          <Link
            href="/templates"
            className="text-neutral-300 hover:text-white transition-colors font-medium"
          >
            Back to Dev Hub
          </Link>
          <span className="font-mono text-[11px] text-neutral-300 truncate">
            Drop 004 Live · Free Express Delivery Over $200
          </span>
          <a
            href="tel:+916395092413"
            className="hidden sm:inline font-mono text-[11px] text-neutral-300 hover:text-white"
          >
            +91 63950 92413
          </a>
        </div>
      </div>

      {/* Sticky Glass Navigation */}
      <header className="sticky top-0 z-40 border-b border-black/10 bg-white/80 backdrop-blur-xl">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-6">
            <span translate="no" className="text-lg font-bold tracking-tight text-neutral-950">
              HYPEX
            </span>
            <nav aria-label="Store sections" className="hidden md:flex items-center gap-5 text-xs font-medium text-neutral-600">
              <a href="#catalog" className="hover:text-black transition-colors">
                Collection
              </a>
              <a href="#lookbook" className="hover:text-black transition-colors">
                Lookbook
              </a>
              <button
                type="button"
                onClick={() => setSizeGuideOpen(true)}
                className="hover:text-black transition-colors cursor-pointer"
              >
                Size Guide
              </button>
            </nav>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setBagOpen(true)}
              className="px-4 py-2 rounded-xl bg-neutral-950 hover:bg-neutral-800 text-white text-xs font-semibold transition-colors cursor-pointer tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950"
            >
              Bag ({bagCount})
            </button>
          </div>
        </div>
      </header>

      {toast && (
        <div
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 px-4 py-3 rounded-xl bg-neutral-950 text-white text-xs font-medium shadow-xl"
        >
          {toast}
        </div>
      )}

      {/* Editorial Hero */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-neutral-500">
              Autumn / Drop 004 Archive
            </p>
            <h1 className="text-2xl sm:text-4xl font-semibold tracking-tight text-neutral-950 leading-[1.12] text-balance">
              Heavyweight essentials engineered for everyday wear.
            </h1>
            <p className="text-sm sm:text-[15px] text-neutral-600 leading-relaxed max-w-lg">
              Cut from 500 GSM French terry and ripstop nylon in strictly numbered runs. Order directly into WhatsApp or standard checkout.
            </p>
            <div className="pt-1 flex flex-wrap gap-3">
              <a
                href="#catalog"
                className="px-5 py-3 rounded-xl bg-neutral-950 hover:bg-neutral-800 text-white text-xs font-semibold transition-colors"
              >
                Shop Drop 004
              </a>
              <button
                type="button"
                onClick={() => setSizeGuideOpen(true)}
                className="px-5 py-3 rounded-xl bg-white border border-black/15 hover:border-black text-neutral-900 text-xs font-medium transition-colors cursor-pointer"
              >
                Sizing Specs
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-neutral-200 border border-black/10">
              <img
                src={LOOKBOOK[lookIndex].image}
                alt={LOOKBOOK[lookIndex].title}
                width={1000}
                height={750}
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-3 left-3 right-3 p-3.5 rounded-xl bg-white/85 backdrop-blur-xl border border-black/10 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <div className="text-xs font-semibold text-neutral-950">
                    {LOOKBOOK[lookIndex].title}
                  </div>
                  <div className="text-[11px] text-neutral-600 truncate">
                    {LOOKBOOK[lookIndex].note}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setLookIndex((i) => (i + 1) % LOOKBOOK.length)}
                  className="px-3 py-1.5 rounded-lg bg-neutral-950 text-white text-[11px] font-medium flex-shrink-0 cursor-pointer"
                >
                  Next Look
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filterable Collection Grid */}
      <section id="catalog" className="max-w-6xl mx-auto px-4 sm:px-6 py-12 border-t border-black/10">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <h2 className="text-xl sm:text-2xl font-semibold text-neutral-950">
            Drop 004 Releases
          </h2>

          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
            {(['All', 'Tops', 'Outerwear', 'Bottoms'] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveFilter(cat)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-medium transition-colors cursor-pointer ${
                  activeFilter === cat
                    ? 'bg-neutral-950 text-white'
                    : 'bg-white border border-black/10 text-neutral-700 hover:border-black/30'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {filteredDrops.map((item) => {
            const activeSize = selectedSizes[item.id] || item.sizes[0];
            return (
              <div
                key={item.id}
                className="group rounded-2xl bg-white border border-black/10 hover:border-black/30 overflow-hidden flex flex-col justify-between transition-colors"
              >
                <div className="relative aspect-[4/5] overflow-hidden bg-neutral-100">
                  <img
                    src={item.image}
                    alt={item.title}
                    width={600}
                    height={750}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-white/90 backdrop-blur-md text-[10px] font-mono text-neutral-900 border border-black/10">
                    {item.edition}
                  </span>
                </div>

                <div className="p-4 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="text-sm font-semibold text-neutral-950 line-clamp-1">
                        {item.title}
                      </h3>
                      <span className="font-mono text-xs font-semibold text-neutral-950 tabular-nums flex-shrink-0">
                        ${item.priceUsd}
                      </span>
                    </div>
                    <p className="text-[11px] text-neutral-500 mt-1">{item.specs}</p>

                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {item.sizes.map((sz) => (
                        <button
                          key={sz}
                          type="button"
                          onClick={() =>
                            setSelectedSizes((prev) => ({ ...prev, [item.id]: sz }))
                          }
                          className={`px-2 py-1 rounded-md text-[11px] font-mono transition-colors cursor-pointer ${
                            activeSize === sz
                              ? 'bg-neutral-950 text-white'
                              : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'
                          }`}
                        >
                          {sz}
                        </button>
                      ))}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => addToBag(item)}
                    className="w-full py-2.5 rounded-xl bg-neutral-950 hover:bg-neutral-800 text-white text-xs font-semibold transition-colors cursor-pointer active:scale-95"
                  >
                    Add to Bag — {activeSize}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Editorial Lookbook Grid */}
      <section id="lookbook" className="max-w-6xl mx-auto px-4 sm:px-6 py-12 border-t border-black/10">
        <h2 className="text-xl font-semibold text-neutral-950 mb-6">Lookbook Campaign</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {LOOKBOOK.map((frame) => (
            <div
              key={frame.title}
              className="rounded-2xl overflow-hidden bg-white border border-black/10"
            >
              <div className="aspect-[16/10] bg-neutral-100 overflow-hidden">
                <img
                  src={frame.image}
                  alt={frame.title}
                  width={800}
                  height={500}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="p-4">
                <h3 className="text-sm font-semibold text-neutral-950">{frame.title}</h3>
                <p className="text-xs text-neutral-600 mt-1 leading-relaxed">{frame.note}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Clean Studio Footer */}
      <footer className="border-t border-black/10 bg-white py-8 px-4 sm:px-6 text-xs text-neutral-600">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <span>HYPEX Urban Streetwear Demo · Built by Dev Hub Studio</span>
          <div className="flex items-center gap-4 font-mono">
            <a href="tel:+916395092413" className="hover:text-black">
              +91 63950 92413
            </a>
            <a href="tel:+919568240334" className="hover:text-black">
              +91 95682 40334
            </a>
          </div>
        </div>
      </footer>

      {/* Shopping Bag Drawer */}
      {bagOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/40 backdrop-blur-xs">
          <div
            role="dialog"
            aria-label="Shopping Bag"
            className="w-full max-w-md bg-white h-full flex flex-col justify-between border-l border-black/10 shadow-2xl"
            style={{ overscrollBehavior: 'contain' }}
          >
            <div className="px-5 py-4 border-b border-black/10 flex items-center justify-between">
              <h2 className="text-base font-semibold text-neutral-950">
                Your Bag ({bagCount})
              </h2>
              <button
                type="button"
                onClick={() => setBagOpen(false)}
                className="px-3 py-1 rounded-lg bg-neutral-100 hover:bg-neutral-200 text-xs font-medium cursor-pointer"
              >
                Close
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-3">
              {bag.length === 0 ? (
                <p className="text-sm text-neutral-500 text-center py-12">
                  Your bag is currently empty.
                </p>
              ) : (
                bag.map((entry) => (
                  <div
                    key={`${entry.product.id}-${entry.size}`}
                    className="p-3 rounded-xl border border-black/10 flex items-center gap-3"
                  >
                    <img
                      src={entry.product.image}
                      alt={entry.product.title}
                      width={64}
                      height={80}
                      className="w-16 h-20 object-cover rounded-lg bg-neutral-100 flex-shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <h3 className="text-xs font-semibold text-neutral-950 truncate">
                        {entry.product.title}
                      </h3>
                      <p className="text-[11px] font-mono text-neutral-500 mt-0.5">
                        Size {entry.size} · ${entry.product.priceUsd}
                      </p>
                      <div className="mt-2 flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => updateQty(entry.product.id, entry.size, -1)}
                          aria-label="Decrease quantity"
                          className="w-7 h-7 rounded-md bg-neutral-100 hover:bg-neutral-200 text-xs font-semibold cursor-pointer"
                        >
                          -
                        </button>
                        <span className="text-xs font-mono tabular-nums">{entry.qty}</span>
                        <button
                          type="button"
                          onClick={() => updateQty(entry.product.id, entry.size, 1)}
                          aria-label="Increase quantity"
                          className="w-7 h-7 rounded-md bg-neutral-100 hover:bg-neutral-200 text-xs font-semibold cursor-pointer"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="p-5 border-t border-black/10 bg-neutral-50 space-y-3">
              <div className="flex items-center justify-between text-sm font-semibold">
                <span>Subtotal</span>
                <span className="font-mono tabular-nums">${bagSubtotalUsd}</span>
              </div>
              <a
                href={`https://wa.me/916395092413?text=${encodeURIComponent(whatsappOrderText)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full py-3 rounded-xl bg-neutral-950 hover:bg-neutral-800 text-white text-xs font-semibold text-center transition-colors"
              >
                Checkout via WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Size Guide Modal */}
      {sizeGuideOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 backdrop-blur-xs p-4">
          <div
            role="dialog"
            aria-label="Size Guide"
            className="w-full max-w-lg rounded-2xl bg-white border border-black/10 p-6 shadow-2xl space-y-4"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-base font-semibold text-neutral-950">Garment Fit Measurements</h2>
              <button
                type="button"
                onClick={() => setSizeGuideOpen(false)}
                className="px-3 py-1 rounded-lg bg-neutral-100 text-xs font-medium cursor-pointer"
              >
                Close
              </button>
            </div>
            <table className="w-full text-xs text-left border-collapse">
              <thead>
                <tr className="border-b border-black/10 text-neutral-500">
                  <th className="py-2">Size</th>
                  <th className="py-2">Chest (in)</th>
                  <th className="py-2">Length (in)</th>
                </tr>
              </thead>
              <tbody className="font-mono tabular-nums divide-y divide-black/10">
                <tr>
                  <td className="py-2.5 font-semibold">S</td>
                  <td className="py-2.5">44</td>
                  <td className="py-2.5">26.5</td>
                </tr>
                <tr>
                  <td className="py-2.5 font-semibold">M</td>
                  <td className="py-2.5">46</td>
                  <td className="py-2.5">27.5</td>
                </tr>
                <tr>
                  <td className="py-2.5 font-semibold">L</td>
                  <td className="py-2.5">48</td>
                  <td className="py-2.5">28.5</td>
                </tr>
                <tr>
                  <td className="py-2.5 font-semibold">XL</td>
                  <td className="py-2.5">51</td>
                  <td className="py-2.5">29.5</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

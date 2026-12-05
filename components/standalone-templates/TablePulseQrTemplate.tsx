'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';

interface Dish {
  id: string;
  name: string;
  desc: string;
  price: number;
  category: 'Starters' | 'Mains' | 'Beverages' | 'Desserts';
  veg: boolean;
  image: string;
}

const MENU: Dish[] = [
  {
    id: 'burrata',
    name: 'Pugliese Burrata & Heirloom Tomatoes',
    desc: 'Artisan burrata, basil oil, roasted garlic sourdough.',
    price: 16,
    category: 'Starters',
    veg: true,
    image:
      'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'calamari',
    name: 'Crispy Salt & Pepper Calamari',
    desc: 'Flash-fried squid rings with smoked lemon aioli.',
    price: 17,
    category: 'Starters',
    veg: false,
    image:
      'https://images.unsplash.com/photo-1599488615731-7e5c2823ff28?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'truffle-pasta',
    name: 'Black Truffle Tagliolini',
    desc: 'Hand-rolled pasta, Alpine butter, 30-month Parmigiano.',
    price: 24,
    category: 'Mains',
    veg: true,
    image:
      'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'ribeye',
    name: 'Wood-Fired Steak Tagliata',
    desc: 'Sliced charred steak, wild arugula, aged balsamic.',
    price: 34,
    category: 'Mains',
    veg: false,
    image:
      'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'yuzu-spritz',
    name: 'Sparkling Yuzu & Mint Cooler',
    desc: 'Cold-pressed citrus tonic with crushed mint.',
    price: 9,
    category: 'Beverages',
    veg: true,
    image:
      'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'tiramisu',
    name: 'Espresso Mascarpone Tiramisu',
    desc: 'Layered savoiardi soaked in single-origin espresso.',
    price: 12,
    category: 'Desserts',
    veg: true,
    image:
      'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=600&q=80',
  },
];

export function TablePulseQrTemplate() {
  const [tableId, setTableId] = useState('Table 04 · Window');
  const [category, setCategory] = useState<'All' | 'Starters' | 'Mains' | 'Beverages' | 'Desserts'>('All');
  const [vegOnly, setVegOnly] = useState(false);
  const [tray, setTray] = useState<Record<string, number>>({ burrata: 1, 'truffle-pasta': 1 });
  const [splitCount, setSplitCount] = useState(2);
  const [waiterStatus, setWaiterStatus] = useState(false);
  const [kitchenSent, setKitchenSent] = useState(false);

  const visibleMenu = useMemo(() => {
    return MENU.filter((item) => {
      if (vegOnly && !item.veg) return false;
      if (category !== 'All' && item.category !== category) return false;
      return true;
    });
  }, [category, vegOnly]);

  const subtotal = useMemo(() => {
    return Object.entries(tray).reduce((sum, [id, qty]) => {
      const dish = MENU.find((m) => m.id === id);
      return sum + (dish ? dish.price * qty : 0);
    }, 0);
  }, [tray]);

  const adjustItem = (id: string, delta: number) => {
    setKitchenSent(false);
    setTray((prev) => {
      const nextQty = (prev[id] || 0) + delta;
      if (nextQty <= 0) {
        const copy = { ...prev };
        delete copy[id];
        return copy;
      }
      return { ...prev, [id]: nextQty };
    });
  };

  return (
    <div className="min-h-screen bg-[#f4f4f5] text-neutral-950 font-sans">
      <div className="bg-neutral-950 text-white text-xs">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-9 flex items-center justify-between">
          <Link href="/templates" className="text-neutral-300 hover:text-white transition-colors">
            Back to Dev Hub
          </Link>
          <span className="font-mono text-[11px] text-neutral-300">TablePulse QR Ordering Demo</span>
          <a href="tel:+916395092413" className="hidden sm:inline font-mono text-neutral-300 hover:text-white">
            +91 63950 92413
          </a>
        </div>
      </div>

      {/* Table Status Bar */}
      <header className="sticky top-0 z-40 border-b border-black/10 bg-white/85 backdrop-blur-xl">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <div>
            <span translate="no" className="text-base font-bold text-neutral-950">
              TablePulse QR
            </span>
            <span className="ml-2 text-[11px] font-mono text-neutral-500 hidden sm:inline">
              {tableId}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <select
              aria-label="Select dining table"
              value={tableId}
              onChange={(e) => setTableId(e.target.value)}
              style={{ backgroundColor: '#ffffff', color: '#09090b' }}
              className="px-2.5 py-1.5 rounded-lg border border-black/15 text-xs font-medium"
            >
              <option value="Table 04 · Window">Table 04</option>
              <option value="Booth 08 · Indoor">Booth 08</option>
              <option value="Patio 02 · Terrace">Patio 02</option>
            </select>

            <button
              type="button"
              onClick={() => {
                setWaiterStatus(true);
                setTimeout(() => setWaiterStatus(false), 3000);
              }}
              className="px-3 py-1.5 rounded-lg border border-black/15 bg-white hover:bg-neutral-100 text-xs font-medium cursor-pointer"
            >
              {waiterStatus ? 'Server Notified' : 'Call Server'}
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Menu Column */}
        <div className="lg:col-span-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <h1 className="text-xl sm:text-2xl font-semibold text-neutral-950">
              Interactive Dine-In Menu
            </h1>
            <label className="inline-flex items-center gap-2 text-xs font-medium text-neutral-700 cursor-pointer">
              <input
                type="checkbox"
                checked={vegOnly}
                onChange={(e) => setVegOnly(e.target.checked)}
                className="rounded border-black/20"
              />
              <span>Vegetarian Only</span>
            </label>
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
            {(['All', 'Starters', 'Mains', 'Beverages', 'Desserts'] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-medium cursor-pointer ${
                  category === cat
                    ? 'bg-neutral-950 text-white'
                    : 'bg-white border border-black/10 text-neutral-700'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {visibleMenu.map((dish) => {
              const qty = tray[dish.id] || 0;
              return (
                <div
                  key={dish.id}
                  className="p-3.5 rounded-2xl bg-white border border-black/10 flex gap-3.5 items-center justify-between"
                >
                  <img
                    src={dish.image}
                    alt={dish.name}
                    width={96}
                    height={96}
                    className="w-20 h-20 rounded-xl object-cover bg-neutral-100 flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-mono text-neutral-500">
                        {dish.veg ? 'VEG' : 'CLASSIC'}
                      </span>
                    </div>
                    <h2 className="text-sm font-semibold text-neutral-950 truncate">
                      {dish.name}
                    </h2>
                    <p className="text-[11px] text-neutral-500 line-clamp-2 mt-0.5">
                      {dish.desc}
                    </p>
                    <div className="mt-2.5 flex items-center justify-between">
                      <span className="font-mono text-xs font-semibold tabular-nums">
                        ${dish.price}
                      </span>
                      {qty === 0 ? (
                        <button
                          type="button"
                          onClick={() => adjustItem(dish.id, 1)}
                          className="px-3 py-1 rounded-lg bg-neutral-950 text-white text-[11px] font-semibold cursor-pointer"
                        >
                          Add
                        </button>
                      ) : (
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => adjustItem(dish.id, -1)}
                            className="w-6 h-6 rounded-md bg-neutral-100 text-xs font-semibold cursor-pointer"
                          >
                            -
                          </button>
                          <span className="font-mono text-xs tabular-nums">{qty}</span>
                          <button
                            type="button"
                            onClick={() => adjustItem(dish.id, 1)}
                            className="w-6 h-6 rounded-md bg-neutral-950 text-white text-xs font-semibold cursor-pointer"
                          >
                            +
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Live Kitchen Ticket & Split-Bill Drawer */}
        <aside className="lg:col-span-4">
          <div className="sticky top-22 p-5 rounded-2xl bg-white border border-black/10 space-y-4">
            <div className="flex items-center justify-between border-b border-black/10 pb-3">
              <h2 className="text-sm font-semibold text-neutral-950">Table Tray</h2>
              <span className="font-mono text-xs text-neutral-500">{tableId}</span>
            </div>

            {Object.keys(tray).length === 0 ? (
              <p className="text-xs text-neutral-500 py-4 text-center">No items added yet.</p>
            ) : (
              <div className="space-y-2.5">
                {Object.entries(tray).map(([id, qty]) => {
                  const item = MENU.find((m) => m.id === id);
                  if (!item) return null;
                  return (
                    <div key={id} className="flex items-center justify-between text-xs">
                      <span className="truncate pr-2">
                        {qty}x {item.name}
                      </span>
                      <span className="font-mono font-medium tabular-nums">
                        ${item.price * qty}
                      </span>
                    </div>
                  );
                })}
              </div>
            )}

            <div className="pt-3 border-t border-black/10 space-y-2 text-xs">
              <div className="flex items-center justify-between font-semibold text-sm">
                <span>Table Total</span>
                <span className="font-mono tabular-nums">${subtotal}</span>
              </div>

              <div className="flex items-center justify-between text-neutral-600 pt-1">
                <span>Split bill ({splitCount} people)</span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setSplitCount((s) => Math.max(1, s - 1))}
                    className="w-6 h-6 rounded bg-neutral-100 cursor-pointer"
                  >
                    -
                  </button>
                  <span className="font-mono font-semibold text-neutral-950 tabular-nums">
                    ${(subtotal / splitCount).toFixed(2)}/ea
                  </span>
                  <button
                    type="button"
                    onClick={() => setSplitCount((s) => Math.min(8, s + 1))}
                    className="w-6 h-6 rounded bg-neutral-100 cursor-pointer"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>

            {kitchenSent ? (
              <div className="p-3 rounded-xl bg-neutral-950 text-white text-xs text-center">
                Kitchen Ticket #KOT-402 sent for {tableId}.
              </div>
            ) : (
              <button
                type="button"
                disabled={subtotal === 0}
                onClick={() => setKitchenSent(true)}
                className="w-full py-3 rounded-xl bg-neutral-950 hover:bg-neutral-800 disabled:opacity-40 text-white text-xs font-semibold cursor-pointer"
              >
                Send Order to Kitchen
              </button>
            )}
          </div>
        </aside>
      </main>
    </div>
  );
}

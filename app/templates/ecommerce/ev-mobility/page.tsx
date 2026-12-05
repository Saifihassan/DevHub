'use client';

import React, { useState } from 'react';
import Link from 'next/link';

export default function EvMobilityPage() {
  const [selectedColor, setSelectedColor] = useState<'obsidian' | 'silver' | 'slate'>('obsidian');
  const [speedMode, setSpeedMode] = useState<'eco' | 'city' | 'hyper'>('city');
  const [rideModalOpen, setRideModalOpen] = useState(false);
  const [rideSubmitted, setRideSubmitted] = useState(false);
  const [rider, setRider] = useState({ name: '', phone: '', city: 'New Delhi', model: 'VOLTX Apex S3' });
  const [savedCount, setSavedCount] = useState(0);

  const rangeByMode = {
    eco: { range: '165 km', topSpeed: '55 km/h', accel: '4.8s (0-40)', regen: 'High Regen' },
    city: { range: '135 km', topSpeed: '85 km/h', accel: '3.4s (0-40)', regen: 'Balanced' },
    hyper: { range: '105 km', topSpeed: '115 km/h', accel: '2.6s (0-40)', regen: 'Track Map' },
  };

  const finishes = {
    obsidian: {
      label: 'Matte Obsidian',
      swatch: 'bg-neutral-950',
      image:
        'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=1000&q=80',
    },
    silver: {
      label: 'Brushed Chrome',
      swatch: 'bg-neutral-300',
      image:
        'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=1000&q=80',
    },
    slate: {
      label: 'Graphite Satin',
      swatch: 'bg-neutral-600',
      image:
        'https://images.unsplash.com/photo-1626847037657-fd3622613ce3?auto=format&fit=crop&w=1000&q=80',
    },
  };

  const vehicles = [
    {
      id: 'ev-01',
      name: 'VOLTX Phantom Apex S3',
      specs: '72V 4.2kWh Lithium NMC · Dual ABS · Connected Cluster',
      price: '$3,850',
      inr: '₹1,45,000',
      tag: 'Flagship EV',
      image:
        'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=800&q=80',
      desc: 'Liquid-cooled mid-drive powertrain delivering 11 kW peak output and instant urban torque.',
    },
    {
      id: 'ev-02',
      name: 'VOLTX Urban Commuter',
      specs: '60V 3.1kWh Removable Battery · 90 km Range · Fast Charge',
      price: '$2,450',
      inr: '₹98,000',
      tag: 'City Commuter',
      image:
        'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=800&q=80',
      desc: 'Lightweight aluminum chassis with swappable dual packs built for zero-downtime commuting.',
    },
    {
      id: 'ev-03',
      name: 'VOLTX Cargo Pro Fleet',
      specs: 'Heavy Rear Rack · 180 km Range · GPS Fleet Telemetry',
      price: '$2,950',
      inr: '₹1,18,000',
      tag: 'Fleet Ready',
      image:
        'https://images.unsplash.com/photo-1626847037657-fd3622613ce3?auto=format&fit=crop&w=800&q=80',
      desc: 'Purpose-built utility platform engineered for high-mileage commercial logistics.',
    },
  ];

  const stats = rangeByMode[speedMode];

  return (
    <div className="min-h-screen bg-[#09090b] text-neutral-100 font-sans selection:bg-white selection:text-black">
      {/* Top Bar */}
      <div className="border-b border-white/10 bg-black text-xs text-neutral-400">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-9 flex items-center justify-between">
          <Link href="/templates" className="hover:text-white transition-colors">
            Back to Dev Hub
          </Link>
          <span className="font-mono text-[11px]">VOLTX Electric Mobility Showcase</span>
          <a href="tel:+916395092413" className="hidden sm:inline font-mono hover:text-white">
            +91 63950 92413
          </a>
        </div>
      </div>

      {/* Frosted Dark Header */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-neutral-950/80 backdrop-blur-xl">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <span translate="no" className="text-lg font-bold tracking-tight text-white">
            VOLTX
          </span>
          <div className="flex items-center gap-3">
            <span className="text-xs font-mono text-neutral-400 tabular-nums">
              Shortlist ({savedCount})
            </span>
            <button
              type="button"
              onClick={() => {
                setRideModalOpen(true);
                setRideSubmitted(false);
              }}
              className="px-4 py-2 rounded-xl bg-white hover:bg-neutral-200 text-neutral-950 text-xs font-semibold transition-colors cursor-pointer"
            >
              Book Test Ride
            </button>
          </div>
        </div>
      </header>

      {/* Hero Split Showroom */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 space-y-5">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-neutral-400">
              Series 03 Electric Flagship
            </p>
            <h1 className="text-2xl sm:text-4xl font-semibold tracking-tight text-white leading-[1.14] text-balance">
              Precision urban electric mobility built for effortless range.
            </h1>
            <p className="text-sm text-neutral-400 leading-relaxed">
              Switch ride modes and bodywork finishes to preview live telemetry before scheduling your showroom test ride.
            </p>

            {/* Color Finish Picker */}
            <div className="space-y-2">
              <span className="text-xs text-neutral-400 block">
                Finish: <strong className="text-white">{finishes[selectedColor].label}</strong>
              </span>
              <div className="flex items-center gap-2.5">
                {(['obsidian', 'silver', 'slate'] as const).map((key) => (
                  <button
                    key={key}
                    type="button"
                    aria-label={finishes[key].label}
                    onClick={() => setSelectedColor(key)}
                    className={`w-8 h-8 rounded-full ${finishes[key].swatch} border transition-transform cursor-pointer ${
                      selectedColor === key
                        ? 'border-white scale-110 ring-2 ring-white/40'
                        : 'border-white/25'
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Drive Mode Switcher */}
            <div className="p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md space-y-3">
              <div className="flex items-center justify-between text-xs text-neutral-400">
                <span>Telemetry Mode</span>
                <span className="font-mono text-white">{stats.regen}</span>
              </div>
              <div className="grid grid-cols-3 gap-1.5">
                {(['eco', 'city', 'hyper'] as const).map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setSpeedMode(m)}
                    className={`py-2 rounded-lg text-xs font-medium capitalize transition-colors cursor-pointer ${
                      speedMode === m
                        ? 'bg-white text-neutral-950 font-semibold'
                        : 'bg-white/5 text-neutral-300 hover:bg-white/10'
                    }`}
                  >
                    {m}
                  </button>
                ))}
              </div>
              <div className="grid grid-cols-3 gap-2 pt-2 border-t border-white/10 text-xs">
                <div>
                  <div className="text-neutral-500">Range</div>
                  <div className="font-mono font-semibold text-white tabular-nums mt-0.5">
                    {stats.range}
                  </div>
                </div>
                <div>
                  <div className="text-neutral-500">Top Speed</div>
                  <div className="font-mono font-semibold text-white tabular-nums mt-0.5">
                    {stats.topSpeed}
                  </div>
                </div>
                <div>
                  <div className="text-neutral-500">0-40 km/h</div>
                  <div className="font-mono font-semibold text-white tabular-nums mt-0.5">
                    {stats.accel}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="relative aspect-[16/10] rounded-2xl overflow-hidden border border-white/15 bg-neutral-900">
              <img
                src={finishes[selectedColor].image}
                alt={finishes[selectedColor].label}
                width={1000}
                height={625}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Models Comparison Grid */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-12 border-t border-white/10">
        <h2 className="text-xl sm:text-2xl font-semibold text-white mb-8">Available Models</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {vehicles.map((v) => (
            <div
              key={v.id}
              className="rounded-2xl bg-white/5 border border-white/10 overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className="aspect-[16/10] overflow-hidden bg-neutral-900">
                  <img
                    src={v.image}
                    alt={v.name}
                    width={800}
                    height={500}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="p-5">
                  <span className="text-[11px] font-mono text-neutral-400">{v.tag}</span>
                  <h3 className="text-base font-semibold text-white mt-1">{v.name}</h3>
                  <p className="text-xs text-neutral-400 mt-1">{v.specs}</p>
                  <p className="text-xs text-neutral-300 mt-3 leading-relaxed">{v.desc}</p>
                </div>
              </div>

              <div className="p-5 pt-0 flex items-center justify-between gap-3">
                <div className="font-mono">
                  <div className="text-sm font-semibold text-white tabular-nums">{v.price}</div>
                  <div className="text-[11px] text-neutral-400 tabular-nums">{v.inr}</div>
                </div>
                <button
                  type="button"
                  onClick={() => setSavedCount((c) => c + 1)}
                  className="px-4 py-2 rounded-xl bg-white hover:bg-neutral-200 text-neutral-950 text-xs font-semibold transition-colors cursor-pointer"
                >
                  Reserve Slot
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-white/10 py-8 px-4 sm:px-6 text-xs text-neutral-400">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <span>VOLTX Mobility Showroom · Powered by Dev Hub Studio</span>
          <div className="flex gap-4 font-mono">
            <a href="tel:+916395092413" className="hover:text-white">+91 63950 92413</a>
            <a href="tel:+919568240334" className="hover:text-white">+91 95682 40334</a>
          </div>
        </div>
      </footer>

      {/* Test Ride Booking Modal */}
      {rideModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-xs p-4">
          <div
            role="dialog"
            aria-label="Book Test Ride"
            className="w-full max-w-md rounded-2xl bg-neutral-900 border border-white/15 p-6 space-y-4"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-base font-semibold text-white">Schedule Test Ride</h2>
              <button
                type="button"
                onClick={() => setRideModalOpen(false)}
                className="px-2.5 py-1 rounded-lg bg-white/10 text-xs text-neutral-200 cursor-pointer"
              >
                Close
              </button>
            </div>

            {rideSubmitted ? (
              <div className="py-4 space-y-3 text-center">
                <p className="text-sm font-medium text-white">
                  Ride slot reserved for {rider.name} ({rider.model}) in {rider.city}.
                </p>
                <a
                  href={`https://wa.me/916395092413?text=${encodeURIComponent(
                    `Hi VOLTX! Booking test ride: ${rider.name}, Phone: ${rider.phone}, Model: ${rider.model}, City: ${rider.city}`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block px-4 py-2 rounded-xl bg-white text-neutral-950 text-xs font-semibold"
                >
                  Confirm on WhatsApp
                </a>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setRideSubmitted(true);
                }}
                className="space-y-3 text-xs"
              >
                <input
                  required
                  type="text"
                  placeholder="Your Name…"
                  value={rider.name}
                  onChange={(e) => setRider({ ...rider, name: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-xl bg-black/60 border border-white/15 text-white"
                />
                <input
                  required
                  type="tel"
                  placeholder="WhatsApp / Phone Number…"
                  value={rider.phone}
                  onChange={(e) => setRider({ ...rider, phone: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-xl bg-black/60 border border-white/15 text-white"
                />
                <select
                  value={rider.model}
                  onChange={(e) => setRider({ ...rider, model: e.target.value })}
                  style={{ backgroundColor: '#18181b', color: '#ffffff' }}
                  className="w-full px-3 py-2.5 rounded-xl border border-white/15"
                >
                  <option value="VOLTX Apex S3">VOLTX Phantom Apex S3</option>
                  <option value="VOLTX Urban Commuter">VOLTX Urban Commuter</option>
                  <option value="VOLTX Cargo Pro Fleet">VOLTX Cargo Pro Fleet</option>
                </select>
                <button
                  type="submit"
                  className="w-full py-2.5 rounded-xl bg-white text-neutral-950 font-semibold cursor-pointer"
                >
                  Confirm Slot
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

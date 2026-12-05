'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';

interface SalonService {
  id: string;
  category: 'Color' | 'Treatments' | 'Cut' | 'Scalp';
  name: string;
  duration: string;
  priceUsd: string;
  priceInr: string;
  image: string;
  desc: string;
}

const SERVICES: SalonService[] = [
  {
    id: 'srv-01',
    category: 'Color',
    name: 'Signature French Balayage & Gloss',
    duration: '180 mins',
    priceUsd: '$240',
    priceInr: '₹8,500',
    image:
      'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=800&q=80',
    desc: 'Custom hand-painted highlights blended to match natural undertone with bonding glaze finish.',
  },
  {
    id: 'srv-02',
    category: 'Treatments',
    name: 'Molecular Keratin Restoration',
    duration: '120 mins',
    priceUsd: '$190',
    priceInr: '₹6,800',
    image:
      'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=80',
    desc: 'Reconstructs hair fiber strength, removes humidity frizz, and locks smooth mirror shine.',
  },
  {
    id: 'srv-03',
    category: 'Cut',
    name: 'Architectural Cut & Signature Blowout',
    duration: '60 mins',
    priceUsd: '$95',
    priceInr: '₹3,200',
    image:
      'https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=800&q=80',
    desc: 'Precision silhouette shaping tailored to face geometry with finished airflow styling.',
  },
  {
    id: 'srv-04',
    category: 'Scalp',
    name: 'Botanical Scalp Detox Therapy',
    duration: '75 mins',
    priceUsd: '$115',
    priceInr: '₹4,000',
    image:
      'https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?auto=format&fit=crop&w=800&q=80',
    desc: 'Micro-mist exfoliation and relaxation massage supporting healthier scalp circulation.',
  },
];

const STYLISTS = [
  { name: 'Elena Vance', role: 'Creative Director · Color', exp: '11 yrs' },
  { name: 'Marcus Cole', role: 'Senior Lead · Precision Cuts', exp: '8 yrs' },
  { name: 'Aria Nair', role: 'Specialist · Keratin & Care', exp: '6 yrs' },
];

export default function UnisexSalonPage() {
  const [filter, setFilter] = useState<'All' | 'Color' | 'Treatments' | 'Cut' | 'Scalp'>('All');
  const [selectedService, setSelectedService] = useState(SERVICES[0].name);
  const [selectedStylist, setSelectedStylist] = useState(STYLISTS[0].name);
  const [booking, setBooking] = useState({ name: '', phone: '', date: '', time: '11:00 AM' });
  const [confirmed, setConfirmed] = useState(false);

  const visibleServices = useMemo(() => {
    if (filter === 'All') return SERVICES;
    return SERVICES.filter((s) => s.category === filter);
  }, [filter]);

  return (
    <div className="min-h-screen bg-[#faf9f7] text-neutral-900 font-sans selection:bg-neutral-900 selection:text-white">
      <div className="bg-neutral-900 text-white text-xs">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-9 flex items-center justify-between">
          <Link href="/templates" className="text-neutral-300 hover:text-white transition-colors">
            Back to Dev Hub
          </Link>
          <span className="font-mono text-[11px] text-neutral-300">VELOUR Studio Demo</span>
          <a href="tel:+916395092413" className="hidden sm:inline font-mono text-neutral-300 hover:text-white">
            +91 63950 92413
          </a>
        </div>
      </div>

      <header className="sticky top-0 z-40 border-b border-black/10 bg-[#faf9f7]/85 backdrop-blur-xl">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <span translate="no" className="text-lg font-semibold tracking-tight text-neutral-950">
            VELOUR Studio
          </span>
          <a
            href="#salon-book"
            className="px-4 py-2 rounded-xl bg-neutral-900 hover:bg-neutral-800 text-white text-xs font-semibold transition-colors"
          >
            Book Appointment
          </a>
        </div>
      </header>

      {/* Editorial Hero */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-neutral-500">
              Unisex Hair &amp; Aesthetics Lounge
            </p>
            <h1 className="text-2xl sm:text-4xl font-semibold tracking-tight text-neutral-950 leading-[1.14] text-balance">
              Thoughtful hair design, restorative rituals, and effortless online booking.
            </h1>
            <p className="text-sm text-neutral-600 leading-relaxed max-w-lg">
              Pick a treatment below, choose your senior stylist, and lock your time slot in seconds with instant WhatsApp confirmation.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="#services"
                className="px-5 py-2.5 rounded-xl bg-neutral-900 text-white text-xs font-semibold"
              >
                Explore Services
              </a>
              <a
                href="#salon-book"
                className="px-5 py-2.5 rounded-xl bg-white border border-black/15 text-neutral-900 text-xs font-medium"
              >
                Reserve Chair
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="aspect-[16/10] rounded-2xl overflow-hidden bg-neutral-200 border border-black/10">
              <img
                src="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1000&q=80"
                alt="Velour Studio Interior"
                width={1000}
                height={625}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Filterable Service Menu */}
      <section id="services" className="max-w-6xl mx-auto px-4 sm:px-6 py-12 border-t border-black/10">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <h2 className="text-xl sm:text-2xl font-semibold text-neutral-950">Treatment Menu</h2>
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
            {(['All', 'Color', 'Treatments', 'Cut', 'Scalp'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setFilter(tab)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-medium transition-colors cursor-pointer ${
                  filter === tab
                    ? 'bg-neutral-900 text-white'
                    : 'bg-white border border-black/10 text-neutral-700 hover:border-black/30'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {visibleServices.map((srv) => (
            <div
              key={srv.id}
              className="rounded-2xl bg-white border border-black/10 overflow-hidden flex flex-col sm:flex-row"
            >
              <div className="sm:w-44 aspect-[4/3] sm:aspect-auto bg-neutral-100 flex-shrink-0">
                <img
                  src={srv.image}
                  alt={srv.name}
                  width={400}
                  height={400}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-neutral-500 font-mono">
                    <span>{srv.category}</span>
                    <span>{srv.duration}</span>
                  </div>
                  <h3 className="text-sm font-semibold text-neutral-950 mt-1">{srv.name}</h3>
                  <p className="text-xs text-neutral-600 mt-1.5 leading-relaxed">{srv.desc}</p>
                </div>

                <div className="mt-4 pt-3 border-t border-black/8 flex items-center justify-between">
                  <span className="font-mono text-xs font-semibold text-neutral-950 tabular-nums">
                    {srv.priceUsd} / {srv.priceInr}
                  </span>
                  <a
                    href="#salon-book"
                    onClick={() => {
                      setSelectedService(srv.name);
                      setConfirmed(false);
                    }}
                    className="px-3 py-1.5 rounded-lg bg-neutral-900 text-white text-[11px] font-semibold"
                  >
                    Select
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Stylists + Appointment Section */}
      <section id="salon-book" className="max-w-6xl mx-auto px-4 sm:px-6 py-12 border-t border-black/10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 space-y-4">
            <h2 className="text-xl font-semibold text-neutral-950">Choose Your Stylist</h2>
            <div className="space-y-2.5">
              {STYLISTS.map((st) => (
                <button
                  key={st.name}
                  type="button"
                  onClick={() => setSelectedStylist(st.name)}
                  className={`w-full text-left p-4 rounded-xl border transition-colors cursor-pointer ${
                    selectedStylist === st.name
                      ? 'bg-neutral-900 text-white border-neutral-900'
                      : 'bg-white text-neutral-900 border-black/10 hover:border-black/30'
                  }`}
                >
                  <div className="flex items-center justify-between text-sm font-semibold">
                    <span>{st.name}</span>
                    <span className="font-mono text-xs opacity-75">{st.exp}</span>
                  </div>
                  <div className="text-xs opacity-75 mt-1">{st.role}</div>
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 p-6 rounded-2xl bg-white border border-black/10">
            {confirmed ? (
              <div className="py-6 text-center space-y-3">
                <h3 className="text-base font-semibold text-neutral-950">
                  Appointment Request Confirmed
                </h3>
                <p className="text-xs text-neutral-600">
                  {booking.name}, we reserved <strong>{selectedService}</strong> with{' '}
                  <strong>{selectedStylist}</strong> at {booking.time}.
                </p>
                <a
                  href={`https://wa.me/916395092413?text=${encodeURIComponent(
                    `Hi VELOUR Studio! Appointment request:\nName: ${booking.name}\nPhone: ${booking.phone}\nService: ${selectedService}\nStylist: ${selectedStylist}\nTime: ${booking.date || 'Next available'} ${booking.time}`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block px-5 py-2.5 rounded-xl bg-neutral-900 text-white text-xs font-semibold"
                >
                  Confirm on WhatsApp
                </a>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setConfirmed(true);
                }}
                className="space-y-4 text-xs"
              >
                <h3 className="text-base font-semibold text-neutral-950">Reserve Your Visit</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="salon-svc" className="block font-medium text-neutral-700 mb-1">
                      Selected Treatment
                    </label>
                    <input
                      id="salon-svc"
                      readOnly
                      value={selectedService}
                      className="w-full px-3 py-2 rounded-xl bg-neutral-100 border border-black/10 text-neutral-900"
                    />
                  </div>
                  <div>
                    <label htmlFor="salon-sty" className="block font-medium text-neutral-700 mb-1">
                      Stylist
                    </label>
                    <input
                      id="salon-sty"
                      readOnly
                      value={selectedStylist}
                      className="w-full px-3 py-2 rounded-xl bg-neutral-100 border border-black/10 text-neutral-900"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    required
                    type="text"
                    placeholder="Your Name…"
                    value={booking.name}
                    onChange={(e) => setBooking({ ...booking, name: e.target.value })}
                    className="w-full px-3 py-2.5 rounded-xl border border-black/15"
                  />
                  <input
                    required
                    type="tel"
                    placeholder="Phone / WhatsApp…"
                    value={booking.phone}
                    onChange={(e) => setBooking({ ...booking, phone: e.target.value })}
                    className="w-full px-3 py-2.5 rounded-xl border border-black/15"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <input
                    type="date"
                    value={booking.date}
                    onChange={(e) => setBooking({ ...booking, date: e.target.value })}
                    className="w-full px-3 py-2.5 rounded-xl border border-black/15"
                  />
                  <select
                    value={booking.time}
                    onChange={(e) => setBooking({ ...booking, time: e.target.value })}
                    style={{ backgroundColor: '#ffffff', color: '#09090b' }}
                    className="w-full px-3 py-2.5 rounded-xl border border-black/15"
                  >
                    <option value="11:00 AM">11:00 AM</option>
                    <option value="02:00 PM">02:00 PM</option>
                    <option value="05:00 PM">05:00 PM</option>
                  </select>
                </div>
                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-neutral-900 hover:bg-neutral-800 text-white font-semibold cursor-pointer"
                >
                  Confirm Appointment
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      <footer className="border-t border-black/10 bg-white py-8 px-4 sm:px-6 text-xs text-neutral-600">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <span>VELOUR Hair &amp; Aesthetics · Demo by Dev Hub Studio</span>
          <div className="flex gap-4 font-mono">
            <a href="tel:+916395092413">+91 63950 92413</a>
            <a href="tel:+919568240334">+91 95682 40334</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

'use client';

import React, { useState } from 'react';
import Link from 'next/link';

interface Course {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  pairing: string;
  dietary: string;
  image: string;
}

const COURSES: Course[] = [
  {
    number: 'Course I',
    title: 'Hokkaido Scallop Tartare & Oscietra Caviar',
    subtitle: 'Tartare de Saint-Jacques',
    description:
      'Hand-dived sea scallop medallion, compressed green apple, yuzu pearls, and chilled verbena emulsion.',
    pairing: 'Domaine Leflaive Puligny-Montrachet 2020',
    dietary: 'Gluten-Free · Pescatarian',
    image:
      'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1000&q=80',
  },
  {
    number: 'Course II',
    title: 'Pan-Seared Duck & Black Winter Truffle',
    subtitle: 'Foie Poêlé aux Truffes',
    description:
      'Caramelized duck preparation, toasted brioche, fig reduction, and freshly shaved Périgord black truffle.',
    pairing: 'Château d’Yquem 2016 Premier Cru',
    dietary: 'Signature Heritage Course',
    image:
      'https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&w=1000&q=80',
  },
  {
    number: 'Course III',
    title: 'Line-Caught Brittany Turbot in Vin Jaune',
    subtitle: 'Turbot Sauvage de Bretagne',
    description:
      'Gently poached Atlantic turbot fillet, wild morel mushroom fricassee, leek velouté, and Jura glaze.',
    pairing: 'Domaine Roulot Meursault 1er Cru 2019',
    dietary: 'Wild Caught · Sustainable',
    image:
      'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1000&q=80',
  },
  {
    number: 'Course IV',
    title: 'Charcoal Roasted Wagyu Tenderloin',
    subtitle: 'Filet de Boeuf Grillé',
    description:
      '45-day dry-aged prime cut finished over binchotan embers with bordelaise reduction and potato mille-feuille.',
    pairing: 'Château Margaux Pavillon Rouge 2017',
    dietary: 'Chef Tasting Selection',
    image:
      'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1000&q=80',
  },
];

export function LetoileFineDiningTemplate() {
  const [selectedCourse, setSelectedCourse] = useState(0);
  const [reservation, setReservation] = useState({
    name: '',
    phone: '',
    date: '2026-12-18',
    time: '19:30',
    guests: '2 Guests',
    menuType: 'Autumn 7-Course Tasting ($220)',
  });
  const [bookingConfirmed, setBookingConfirmed] = useState(false);

  const currentCourse = COURSES[selectedCourse] || COURSES[0];

  return (
    <div className="min-h-screen bg-[#fbf9f6] text-neutral-900 font-sans selection:bg-neutral-900 selection:text-white">
      <div className="bg-neutral-950 text-white text-xs">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-9 flex items-center justify-between">
          <Link href="/templates" className="text-neutral-300 hover:text-white transition-colors">
            Back to Dev Hub
          </Link>
          <span className="font-mono text-[11px] text-neutral-300">
            L’ÉTOILE Gastronomie Demo
          </span>
          <a href="tel:+916395092413" className="hidden sm:inline font-mono text-neutral-300 hover:text-white">
            +91 63950 92413
          </a>
        </div>
      </div>

      <header className="sticky top-0 z-40 border-b border-black/10 bg-[#fbf9f6]/85 backdrop-blur-xl">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <span translate="no" className="text-lg font-semibold tracking-tight text-neutral-950">
            L’ÉTOILE
          </span>
          <div className="flex items-center gap-4 text-xs">
            <a href="#tasting" className="hidden sm:inline text-neutral-600 hover:text-black">
              Tasting Menu
            </a>
            <a
              href="#reserve"
              className="px-4 py-2 rounded-xl bg-neutral-950 text-white font-semibold"
            >
              Reserve Table
            </a>
          </div>
        </div>
      </header>

      {/* Hero Split */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-neutral-500">
              Seasonal Gastronomy &amp; Cellar
            </p>
            <h1 className="text-2xl sm:text-4xl font-semibold tracking-tight text-neutral-950 leading-[1.14] text-balance">
              Seasonal tasting menus crafted with quiet culinary precision.
            </h1>
            <p className="text-sm text-neutral-600 leading-relaxed max-w-lg">
              Explore our curated evening degustation sequence below, inspect sommelier wine pairings, and book an intimate table online.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="#tasting"
                className="px-5 py-2.5 rounded-xl bg-neutral-950 text-white text-xs font-semibold"
              >
                Explore Tasting Menu
              </a>
              <a
                href="#reserve"
                className="px-5 py-2.5 rounded-xl bg-white border border-black/15 text-neutral-900 text-xs font-medium"
              >
                Table Concierge
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="aspect-[16/10] rounded-2xl overflow-hidden bg-neutral-200 border border-black/10">
              <img
                src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1000&q=80"
                alt="L'Etoile Main Dining Room"
                width={1000}
                height={625}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Course Switcher */}
      <section id="tasting" className="max-w-6xl mx-auto px-4 sm:px-6 py-12 border-t border-black/10">
        <h2 className="text-xl sm:text-2xl font-semibold text-neutral-950 mb-6">
          Autumn Degustation Sequence
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-5 space-y-2.5">
            {COURSES.map((c, idx) => (
              <button
                key={c.number}
                type="button"
                onClick={() => setSelectedCourse(idx)}
                className={`w-full text-left p-4 rounded-xl border transition-colors cursor-pointer ${
                  selectedCourse === idx
                    ? 'bg-neutral-950 text-white border-neutral-950'
                    : 'bg-white text-neutral-900 border-black/10 hover:border-black/30'
                }`}
              >
                <div className="text-[11px] font-mono opacity-75">{c.number}</div>
                <div className="text-sm font-semibold mt-0.5">{c.title}</div>
                <div className="text-xs opacity-75 mt-0.5 italic">{c.subtitle}</div>
              </button>
            ))}
          </div>

          <div className="lg:col-span-7 rounded-2xl bg-white border border-black/10 overflow-hidden">
            <div className="aspect-[16/9] bg-neutral-100 overflow-hidden">
              <img
                src={currentCourse.image}
                alt={currentCourse.title}
                width={900}
                height={506}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6 space-y-4">
              <div className="flex items-center justify-between text-xs text-neutral-500 font-mono">
                <span>{currentCourse.number}</span>
                <span>{currentCourse.dietary}</span>
              </div>
              <h3 className="text-lg font-semibold text-neutral-950">{currentCourse.title}</h3>
              <p className="text-sm text-neutral-600 leading-relaxed">{currentCourse.description}</p>
              <div className="pt-3 border-t border-black/10 text-xs">
                <span className="text-neutral-500">Sommelier Pairing: </span>
                <strong className="text-neutral-950">{currentCourse.pairing}</strong>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Concierge Booking */}
      <section id="reserve" className="max-w-4xl mx-auto px-4 sm:px-6 py-12 border-t border-black/10">
        <div className="p-6 sm:p-8 rounded-2xl bg-white border border-black/10">
          {bookingConfirmed ? (
            <div className="py-6 text-center space-y-3">
              <h2 className="text-lg font-semibold text-neutral-950">Reservation Request Sent</h2>
              <p className="text-xs text-neutral-600">
                Table for {reservation.guests} on {reservation.date} at {reservation.time} ({reservation.menuType}).
              </p>
              <a
                href={`https://wa.me/916395092413?text=${encodeURIComponent(
                  `Hi L'ETOILE Concierge! Table booking:\nName: ${reservation.name}\nPhone: ${reservation.phone}\nDate: ${reservation.date} ${reservation.time}\nParty: ${reservation.guests}\nMenu: ${reservation.menuType}`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block px-5 py-2.5 rounded-xl bg-neutral-950 text-white text-xs font-semibold"
              >
                Confirm via WhatsApp
              </a>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setBookingConfirmed(true);
              }}
              className="space-y-4 text-xs"
            >
              <h2 className="text-lg font-semibold text-neutral-950">Request Table Reservation</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  required
                  type="text"
                  placeholder="Guest Name…"
                  value={reservation.name}
                  onChange={(e) => setReservation({ ...reservation, name: e.target.value })}
                  className="px-3 py-2.5 rounded-xl border border-black/15"
                />
                <input
                  required
                  type="tel"
                  placeholder="Phone / WhatsApp…"
                  value={reservation.phone}
                  onChange={(e) => setReservation({ ...reservation, phone: e.target.value })}
                  className="px-3 py-2.5 rounded-xl border border-black/15"
                />
              </div>
              <div className="grid grid-cols-3 gap-3">
                <input
                  type="date"
                  value={reservation.date}
                  onChange={(e) => setReservation({ ...reservation, date: e.target.value })}
                  className="px-3 py-2.5 rounded-xl border border-black/15"
                />
                <select
                  value={reservation.time}
                  onChange={(e) => setReservation({ ...reservation, time: e.target.value })}
                  style={{ backgroundColor: '#ffffff', color: '#09090b' }}
                  className="px-3 py-2.5 rounded-xl border border-black/15"
                >
                  <option value="19:00">7:00 PM</option>
                  <option value="19:30">7:30 PM</option>
                  <option value="20:30">8:30 PM</option>
                </select>
                <select
                  value={reservation.guests}
                  onChange={(e) => setReservation({ ...reservation, guests: e.target.value })}
                  style={{ backgroundColor: '#ffffff', color: '#09090b' }}
                  className="px-3 py-2.5 rounded-xl border border-black/15"
                >
                  <option value="2 Guests">2 Guests</option>
                  <option value="4 Guests">4 Guests</option>
                  <option value="6 Guests">6 Guests</option>
                </select>
              </div>
              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-neutral-950 hover:bg-neutral-800 text-white font-semibold cursor-pointer"
              >
                Request Table
              </button>
            </form>
          )}
        </div>
      </section>

      <footer className="border-t border-black/10 bg-white py-8 px-4 sm:px-6 text-xs text-neutral-600">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <span>L’ÉTOILE Dining Experience · Built by Dev Hub Studio</span>
          <div className="flex gap-4 font-mono">
            <a href="tel:+916395092413">+91 63950 92413</a>
            <a href="tel:+919568240334">+91 95682 40334</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PersistentBackground from '@/components/PersistentBackground';
import HeroPortalSection from '@/components/HeroPortalSection';
import { GlareHover } from '@/components/ui/GlareHover';
import { ShimmerButton } from '@/components/ui/ShimmerButton';
import { NumberTicker } from '@/components/ui/NumberTicker';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { ProjectCard } from '@/components/ProjectCard';
import { AGENCY_PROJECTS } from '@/data/agencyShowcase';
import {
  ArrowRightIcon,
  CartIcon,
  StoreIcon,
  QrCodeIcon,
  BrainIcon,
  CheckIcon,
  ExternalLinkIcon,
  WhatsAppIcon,
} from '@/components/icons';

const PILLARS = [
  {
    id: 'ecom',
    title: 'E-Commerce & Storefronts',
    tag: 'D2C & Retail',
    description:
      'High-speed online stores with slide-out cart drawers, multi-currency support, and Stripe or WhatsApp checkout.',
    href: '#agency-consultation',
    cta: 'Start a storefront',
    Icon: CartIcon,
  },
  {
    id: 'local',
    title: 'Local Businesses & Studios',
    tag: 'Local SEO',
    description:
      'Clean websites for cafés, salons, gyms, and clinics engineered for local search and direct bookings.',
    href: '#agency-consultation',
    cta: 'Launch a studio site',
    Icon: StoreIcon,
  },
  {
    id: 'software',
    title: 'QR Menus & Booking Software',
    tag: 'Zero Commission',
    description:
      'Commission-free dine-in QR ordering, split-bill tables, salon chair calendars, and NFC digital cards.',
    href: '#agency-consultation',
    cta: 'Deploy booking tools',
    Icon: QrCodeIcon,
  },
  {
    id: 'ai',
    title: 'Autonomous AI Agents & RAG',
    tag: '24/7 Support',
    description:
      '24/7 website and WhatsApp support bots, phone voice receptionists, and grounded knowledge search.',
    href: '#agency-consultation',
    cta: 'Build an AI agent',
    Icon: BrainIcon,
  },
];

const DELIVERY_STEPS = [
  {
    step: '01',
    time: 'Hour 01',
    title: 'Scope & architecture',
    summary: 'Align on business goals, core workflows, and integrations with a clear fixed turnaround quote.',
  },
  {
    step: '02',
    time: 'Hour 12',
    title: 'Brand & content',
    summary: 'Our engineers adapt styling, product catalogs, booking rules, or AI knowledge bases.',
  },
  {
    step: '03',
    time: 'Hour 36',
    title: 'Speed & mobile QA',
    summary: 'Full verification across Core Web Vitals, schema metadata, and responsive edge flows.',
  },
  {
    step: '04',
    time: 'Hour 48',
    title: 'Domain & handover',
    summary: 'SSL live on your custom domain with 100% repository and credential ownership transferred.',
  },
];

const QUICK_SCOPES = [
  {
    label: 'Online Store',
    category: 'Online Store / E-Commerce',
    note: 'Looking for a fast storefront with cart drawer, Stripe/Razorpay, and WhatsApp direct checkout.',
  },
  {
    label: 'Salon / Local Site',
    category: 'Local Business / Salon / Clinic Website',
    note: 'Need a mobile-first local business site with Google Maps SEO and direct booking inquiries.',
  },
  {
    label: 'Restaurant QR Menu',
    category: 'Restaurant QR Ordering / Booking',
    note: 'Need a contactless table QR menu with ordering and table reservations.',
  },
  {
    label: 'AI Chatbot / Voice',
    category: 'AI Chatbot / Voice Assistant',
    note: 'Want a 24/7 AI support chatbot or voice receptionist trained on our business FAQs.',
  },
];

export default function HomePage() {
  const [consultationSubmitted, setConsultationSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [consultationData, setConsultationData] = useState({
    name: '',
    phone: '',
    email: '',
    category: 'Online Store / E-Commerce',
    brief: '',
  });

  const projects = AGENCY_PROJECTS;

  const handleQuickScope = (scope: (typeof QUICK_SCOPES)[number]) => {
    setConsultationSubmitted(false);
    setConsultationData((prev) => ({
      ...prev,
      category: scope.category,
      brief: scope.note,
    }));
  };

  const handleConsultationSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const clientFormPromise = fetch('https://formsubmit.co/ajax/5cad712093b2a075287e42a8f95b132e', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          _subject: `⚡ New DEVHUB Lead: ${consultationData.name} (${consultationData.category})`,
          _template: 'table',
          _captcha: 'false',
          Client_Name: consultationData.name,
          Phone_WhatsApp: consultationData.phone,
          Email_Address: consultationData.email || 'Not provided',
          Selected_Solution: consultationData.category,
          Project_Notes: consultationData.brief || 'No notes provided',
          Source_Page: 'Home Page Consultation Form',
          Submitted_At: new Date().toLocaleString(),
        }),
      }).catch((err) => console.error('Client FormSubmit error:', err));

      const apiPromise = fetch('/api/inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...consultationData,
          source: 'Home Page Consultation Form',
        }),
      }).catch((err) => console.error('Server API error:', err));

      await Promise.allSettled([clientFormPromise, apiPromise]);
    } catch (err) {
      console.error('Submission error:', err);
    } finally {
      setIsSubmitting(false);
      setConsultationSubmitted(true);
    }
  };

  return (
    <div className="relative min-h-screen bg-black text-white font-sans">
      <PersistentBackground overlay="subtle" />
      <Navbar />

      <main>
        {/* 1. Full-Screen Minimalist Hero with React Bits Particles */}
        <HeroPortalSection />

        {/* 2. Core Metrics Strip */}
        <section
          id="home-metrics"
          aria-label="Key outcomes"
          className="relative z-10 border-b border-white/[0.08] bg-black py-10"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 sm:grid-cols-4 gap-8">
            <ScrollReveal delay={0}>
              <div className="text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-white tabular-nums">
                <NumberTicker value={48} />h
              </div>
              <div className="text-xs text-zinc-400 mt-1">Turnkey launch</div>
            </ScrollReveal>
            <ScrollReveal delay={80}>
              <div className="text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-white tabular-nums">
                <NumberTicker value={0.38} decimalPlaces={2} />s
              </div>
              <div className="text-xs text-zinc-400 mt-1">Median page load</div>
            </ScrollReveal>
            <ScrollReveal delay={160}>
              <div className="text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-white tabular-nums">
                <NumberTicker value={82} />%
              </div>
              <div className="text-xs text-zinc-400 mt-1">Support automated</div>
            </ScrollReveal>
            <ScrollReveal delay={240}>
              <div className="text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-white tabular-nums">
                <NumberTicker value={100} />%
              </div>
              <div className="text-xs text-zinc-400 mt-1">Code &amp; IP owned</div>
            </ScrollReveal>
          </div>
        </section>

        {/* 3. Symmetrical 2x2 Capabilities Grid */}
        <section
          id="home-capabilities"
          className="relative z-10 py-16 sm:py-20 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8"
        >
          <ScrollReveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div className="max-w-xl">
                <h2 className="text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-white">
                  Four pillars, built for clarity.
                </h2>
                <p className="text-sm text-zinc-400 mt-2 leading-relaxed">
                  Clean Next.js systems built for fast mobile conversion, local visibility, and automated support.
                </p>
              </div>
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 text-xs font-semibold text-white hover:text-zinc-300 transition-colors shrink-0"
              >
                <span>See our work</span>
                <ArrowRightIcon size={14} />
              </Link>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {PILLARS.map((pillar, idx) => {
              const Icon = pillar.Icon;
              return (
                <ScrollReveal key={pillar.id} delay={(idx % 2) * 90} className="h-full">
                  <GlareHover
                    color="#FFFFFF"
                    opacity={0.07}
                    className="h-full rounded-2xl border border-white/10 bg-[#060606] hover:border-white/30 transition-colors p-6 sm:p-7 flex flex-col justify-between gap-6"
                  >
                    <div className="space-y-4">
                      <div className="flex items-center justify-between gap-4">
                        <div className="w-10 h-10 rounded-xl bg-white/[0.05] border border-white/12 text-white flex items-center justify-center">
                          <Icon size={18} />
                        </div>
                        <span className="text-xs text-zinc-400">{pillar.tag}</span>
                      </div>

                      <div>
                        <h3 className="text-lg font-semibold tracking-[-0.015em] text-white">
                          {pillar.title}
                        </h3>
                        <p className="text-sm text-zinc-400 mt-2 leading-relaxed">
                          {pillar.description}
                        </p>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-white/[0.08]">
                      <a
                        href={pillar.href}
                        className="group/link inline-flex items-center gap-2 text-xs font-semibold text-white hover:text-zinc-300 transition-colors"
                      >
                        <span>{pillar.cta}</span>
                        <ArrowRightIcon
                          size={13}
                          className="transition-transform duration-200 group-hover/link:translate-x-1"
                        />
                      </a>
                    </div>
                  </GlareHover>
                </ScrollReveal>
              );
            })}
          </div>
        </section>

        {/* 4. Minimalist 48-Hour Launch Sequence */}
        <section className="relative z-10 py-14 sm:py-18 border-t border-white/[0.08]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <ScrollReveal>
              <div className="max-w-xl mb-10">
                <h2 className="text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-white">
                  Kickoff to live domain in 48 hours.
                </h2>
                <p className="text-sm text-zinc-400 mt-2 leading-relaxed">
                  A structured two-day build cycle from foundation selection to full repository handover.
                </p>
              </div>
            </ScrollReveal>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {DELIVERY_STEPS.map((item, idx) => (
                <ScrollReveal key={item.step} delay={idx * 80} className="h-full">
                  <div className="h-full rounded-2xl border border-white/10 bg-[#060606] hover:border-white/25 transition-colors p-5 sm:p-6 flex flex-col justify-between gap-4">
                    <div className="flex items-center justify-between text-xs text-zinc-400 tabular-nums">
                      <span className="font-semibold text-white">{item.step}</span>
                      <span>{item.time}</span>
                    </div>
                    <div>
                      <h3 className="text-base font-semibold text-white">{item.title}</h3>
                      <p className="text-xs text-zinc-400 mt-2 leading-relaxed">{item.summary}</p>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Our Work */}
        <section className="relative z-10 py-16 sm:py-20 border-t border-white/[0.08] bg-[#040404]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <ScrollReveal>
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
                <div className="max-w-xl">
                  <h2 className="text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-white">
                    Our work.
                  </h2>
                  <p className="text-sm text-zinc-400 mt-2 leading-relaxed">
                    Selected digital storefronts, QR hospitality tools, and production AI platforms.
                  </p>
                </div>
                <Link
                  href="/projects"
                  className="inline-flex items-center gap-2 text-xs font-semibold text-white hover:text-zinc-300 transition-colors shrink-0"
                >
                  <span>Explore Our Work</span>
                  <ArrowRightIcon size={14} />
                </Link>
              </div>
            </ScrollReveal>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {projects.map((project, idx) => (
                <ScrollReveal key={project.id} delay={(idx % 3) * 90} className="h-full">
                  <ProjectCard project={project} />
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* 6. Minimal Consultation Workspace */}
        <section
          id="agency-consultation"
          className="relative z-10 py-16 sm:py-20 border-t border-white/[0.08]"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              <ScrollReveal className="lg:col-span-5 space-y-6">
                <div>
                  <h2 className="text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-white">
                    Start your project.
                  </h2>
                  <p className="text-sm text-zinc-400 mt-2.5 leading-relaxed">
                    Share your goals or pick a scope below. We respond with a blueprint and quote within hours.
                  </p>
                </div>

                <div className="space-y-2.5">
                  <span className="text-xs font-medium text-zinc-500 block">
                    Quick-fill a project type
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {QUICK_SCOPES.map((scope) => {
                      const active = consultationData.category === scope.category;
                      return (
                        <button
                          key={scope.label}
                          type="button"
                          onClick={() => handleQuickScope(scope)}
                          className={`px-3.5 py-2 rounded-full text-xs font-medium transition-all cursor-pointer border ${
                            active
                              ? 'bg-white border-white text-black font-semibold'
                              : 'bg-black border-white/15 text-zinc-400 hover:text-white hover:border-white/35'
                          }`}
                        >
                          {scope.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="space-y-2.5 pt-2">
                  <a
                    href="https://wa.me/916395092413?text=Hi%20DEVHUB!%20I%20want%20to%20build%20a%20project."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-4 rounded-xl border border-white/10 bg-[#060606] hover:border-white/30 transition-colors flex items-center justify-between gap-4"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-lg bg-white/[0.06] border border-white/12 text-white flex items-center justify-center shrink-0">
                        <WhatsAppIcon size={16} />
                      </div>
                      <div>
                        <div className="text-sm font-medium text-white">WhatsApp Desk</div>
                        <div className="text-xs text-zinc-400 tabular-nums">+91 63950 92413</div>
                      </div>
                    </div>
                    <ExternalLinkIcon size={14} className="text-white shrink-0" />
                  </a>

                  <a
                    href="mailto:admindevvhubb@gmail.com"
                    className="p-4 rounded-xl border border-white/10 bg-[#060606] hover:border-white/30 transition-colors flex items-center justify-between gap-4"
                  >
                    <div>
                      <div className="text-sm font-medium text-white">Direct Email</div>
                      <div className="text-xs text-zinc-400 mt-0.5">admindevvhubb@gmail.com</div>
                    </div>
                    <ArrowRightIcon size={14} className="text-white shrink-0" />
                  </a>
                </div>
              </ScrollReveal>

              <ScrollReveal delay={120} className="lg:col-span-7">
                <div className="rounded-2xl border border-white/12 bg-[#060606] p-6 sm:p-8">
                  {consultationSubmitted ? (
                    <div className="text-center py-8 space-y-5">
                      <div className="w-12 h-12 rounded-xl bg-white/10 border border-white/25 text-white flex items-center justify-center mx-auto">
                        <CheckIcon size={22} />
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold text-white">Inquiry delivered</h3>
                        <p className="text-sm text-zinc-400 max-w-md mx-auto mt-2 leading-relaxed">
                          Thank you, <span className="text-white font-semibold">{consultationData.name}</span>. Your brief has been dispatched to{' '}
                          <span className="text-white">admindevvhubb@gmail.com</span>. We will reply within 24 hours.
                        </p>
                      </div>
                      <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                        <a
                          href={`https://wa.me/916395092413?text=${encodeURIComponent(
                            `Hi DEVHUB! I just submitted an inquiry.\nName: ${consultationData.name}\nSolution: ${consultationData.category}\nNotes: ${consultationData.brief}`
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-5 py-2.5 rounded-full bg-white text-black text-xs font-semibold inline-flex items-center gap-2 hover:bg-zinc-200 transition-colors"
                        >
                          <WhatsAppIcon size={14} />
                          <span>Fast-track on WhatsApp</span>
                        </a>
                        <button
                          type="button"
                          onClick={() => {
                            setConsultationSubmitted(false);
                            setConsultationData({
                              name: '',
                              phone: '',
                              email: '',
                              category: 'Online Store / E-Commerce',
                              brief: '',
                            });
                          }}
                          className="px-5 py-2.5 rounded-full border border-white/20 bg-black text-xs font-medium text-white hover:border-white/50 transition-colors cursor-pointer"
                        >
                          Send another brief
                        </button>
                      </div>
                    </div>
                  ) : (
                    <form onSubmit={handleConsultationSubmit} className="space-y-4">
                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <label htmlFor="home-name" className="block text-xs font-medium text-zinc-400 mb-1.5">
                            Your name or brand
                          </label>
                          <input
                            id="home-name"
                            type="text"
                            required
                            value={consultationData.name}
                            onChange={(e) => setConsultationData({ ...consultationData, name: e.target.value })}
                            placeholder="e.g. Liam Parker"
                            className="w-full px-3.5 py-2.5 rounded-xl bg-black border border-white/15 text-white placeholder-zinc-600 text-sm focus:outline-none focus:border-white transition-colors"
                          />
                        </div>
                        <div>
                          <label htmlFor="home-phone" className="block text-xs font-medium text-zinc-400 mb-1.5">
                            Phone or WhatsApp number
                          </label>
                          <input
                            id="home-phone"
                            type="tel"
                            required
                            value={consultationData.phone}
                            onChange={(e) => setConsultationData({ ...consultationData, phone: e.target.value })}
                            placeholder="+91 63950 92413"
                            className="w-full px-3.5 py-2.5 rounded-xl bg-black border border-white/15 text-white placeholder-zinc-600 text-sm focus:outline-none focus:border-white transition-colors"
                          />
                        </div>
                      </div>

                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <label htmlFor="home-category" className="block text-xs font-medium text-zinc-400 mb-1.5">
                            What are you building?
                          </label>
                          <select
                            id="home-category"
                            value={consultationData.category}
                            onChange={(e) => setConsultationData({ ...consultationData, category: e.target.value })}
                            className="w-full px-3.5 py-2.5 rounded-xl bg-black border border-white/15 text-white text-sm focus:outline-none focus:border-white transition-colors"
                          >
                            <option>Online Store / E-Commerce</option>
                            <option>Local Business / Salon / Clinic Website</option>
                            <option>Restaurant QR Ordering / Booking</option>
                            <option>AI Chatbot / Voice Assistant</option>
                            <option>Custom Web Application</option>
                          </select>
                        </div>
                        <div>
                          <label htmlFor="home-email" className="block text-xs font-medium text-zinc-400 mb-1.5">
                            Email address (optional)
                          </label>
                          <input
                            id="home-email"
                            type="email"
                            value={consultationData.email}
                            onChange={(e) => setConsultationData({ ...consultationData, email: e.target.value })}
                            placeholder="you@company.com"
                            className="w-full px-3.5 py-2.5 rounded-xl bg-black border border-white/15 text-white placeholder-zinc-600 text-sm focus:outline-none focus:border-white transition-colors"
                          />
                        </div>
                      </div>

                      <div>
                        <label htmlFor="home-brief" className="block text-xs font-medium text-zinc-400 mb-1.5">
                          Project requirements
                        </label>
                        <textarea
                          id="home-brief"
                          rows={4}
                          value={consultationData.brief}
                          onChange={(e) => setConsultationData({ ...consultationData, brief: e.target.value })}
                          placeholder="Tell us what you want to build or which template fits your vision..."
                          className="w-full px-3.5 py-2.5 rounded-xl bg-black border border-white/15 text-white placeholder-zinc-600 text-sm focus:outline-none focus:border-white transition-colors"
                        />
                      </div>

                      <ShimmerButton
                        type="submit"
                        disabled={isSubmitting}
                        background="#FFFFFF"
                        shimmerColor="#FFFFFF"
                        borderRadius="12px"
                        className="w-full py-3 text-sm font-semibold disabled:opacity-60"
                      >
                        {isSubmitting ? (
                          <span>Sending project inquiry...</span>
                        ) : (
                          <>
                            <span>Send Project Inquiry</span>
                            <ArrowRightIcon size={15} />
                          </>
                        )}
                      </ShimmerButton>
                    </form>
                  )}
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

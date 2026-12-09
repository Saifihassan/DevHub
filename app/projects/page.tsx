'use client';

import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PersistentBackground from '@/components/PersistentBackground';
import { ProjectCard } from '@/components/ProjectCard';
import { NumberTicker } from '@/components/ui/NumberTicker';
import { ShimmerButton } from '@/components/ui/ShimmerButton';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { AGENCY_PROJECTS } from '@/data/agencyShowcase';
import { CheckIcon, ArrowRightIcon } from '@/components/icons';

export default function ProjectsPage() {
  const [consultationSubmitted, setConsultationSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [consultationData, setConsultationData] = useState({
    name: '',
    phone: '',
    email: '',
    category: 'Online Store / E-Commerce',
    brief: '',
  });

  const handleConsultationSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const clientFormPromise = fetch('https://formsubmit.co/ajax/5cad712093b2a075287e42a8f95b132e', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          _subject: `⚡ New DEVHUB Lead: ${consultationData.name} (${consultationData.category})`,
          _template: 'table',
          _captcha: 'false',
          Client_Name: consultationData.name,
          Phone_WhatsApp: consultationData.phone,
          Email_Address: consultationData.email || 'Not provided',
          Selected_Solution: consultationData.category,
          Project_Notes: consultationData.brief || 'No notes provided',
          Source_Page: 'Projects Showcase Page',
          Submitted_At: new Date().toLocaleString(),
        }),
      }).catch((err) => console.error('Client FormSubmit error:', err));

      const apiPromise = fetch('/api/inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...consultationData, source: 'Projects Showcase Page' }),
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
      <PersistentBackground overlay="translucent" />
      <Navbar />

      {/* Minimal Monochrome Hero */}
      <section className="relative border-b border-white/[0.08] bg-black">
        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-10 sm:pt-28 sm:pb-12">
          <ScrollReveal>
            <div className="max-w-xl">
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-[-0.025em] text-white leading-[1.15]">
                Our work.
              </h1>
              <p className="text-sm text-zinc-400 mt-3 max-w-[56ch] leading-relaxed">
                Live production stores, QR dining systems, voice receptionists, and multi-agent platforms built for real brands.
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-white/10 grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-3xl">
              <div>
                <div className="text-xl sm:text-2xl font-semibold text-white tabular-nums">
                  <NumberTicker value={48} />h
                </div>
                <div className="text-xs text-zinc-400 mt-0.5">Average turnaround</div>
              </div>
              <div>
                <div className="text-xl sm:text-2xl font-semibold text-white tabular-nums">
                  <NumberTicker value={100} />%
                </div>
                <div className="text-xs text-zinc-400 mt-0.5">Code ownership</div>
              </div>
              <div>
                <div className="text-xl sm:text-2xl font-semibold text-white tabular-nums">
                  <NumberTicker value={0.38} decimalPlaces={2} />s
                </div>
                <div className="text-xs text-zinc-400 mt-0.5">Median page load</div>
              </div>
              <div>
                <div className="text-xl sm:text-2xl font-semibold text-white tabular-nums">
                  <NumberTicker value={99.9} decimalPlaces={1} />%
                </div>
                <div className="text-xs text-zinc-400 mt-0.5">Edge uptime</div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="relative z-10 py-12 pb-20 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {AGENCY_PROJECTS.map((project, idx) => (
            <ScrollReveal key={project.id} delay={(idx % 3) * 90} className="h-full">
              <ProjectCard project={project} />
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* Consultation Form */}
      <section
        id="projects-consultation"
        className="relative z-10 py-16 sm:py-20 border-t border-white/[0.08] bg-[#040404]"
      >
        <ScrollReveal className="max-w-2xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-8">
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-white">
              Have a project in mind?
            </h2>
            <p className="text-sm text-zinc-400 mt-2 leading-relaxed">
              Whether you need a custom store, QR ordering platform, or AI assistant, we ship in 48 hours.
            </p>
          </div>

          <div className="rounded-2xl border border-white/12 bg-[#060606] p-6 sm:p-8">
            {consultationSubmitted ? (
              <div className="text-center py-8 space-y-4">
                <div className="w-12 h-12 rounded-xl bg-white/10 border border-white/25 text-white flex items-center justify-center mx-auto">
                  <CheckIcon size={22} />
                </div>
                <h3 className="text-xl font-semibold text-white">
                  Inquiry delivered
                </h3>
                <p className="text-sm text-zinc-400 max-w-md mx-auto">
                  Thank you, <span className="text-white font-semibold">{consultationData.name}</span>. Your brief has been sent to{' '}
                  <span className="text-white">admindevvhubb@gmail.com</span>.
                </p>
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
                    className="px-5 py-2.5 rounded-full bg-white text-black text-xs font-semibold cursor-pointer"
                  >
                    Send another inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleConsultationSubmit} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="prj-name" className="block text-xs font-medium text-zinc-400 mb-1.5">
                        Your name or brand
                      </label>
                      <input
                        id="prj-name"
                        type="text"
                        required
                        value={consultationData.name}
                        onChange={(e) => setConsultationData({ ...consultationData, name: e.target.value })}
                        placeholder="e.g. Liam Parker"
                        className="w-full px-4 py-3 rounded-xl bg-black border border-white/15 text-white placeholder-zinc-600 text-sm focus:outline-none focus:border-white"
                      />
                    </div>
                    <div>
                      <label htmlFor="prj-phone" className="block text-xs font-medium text-zinc-400 mb-1.5">
                        Phone or WhatsApp
                      </label>
                      <input
                        id="prj-phone"
                        type="tel"
                        required
                        value={consultationData.phone}
                        onChange={(e) => setConsultationData({ ...consultationData, phone: e.target.value })}
                        placeholder="+91 63950 92413"
                        className="w-full px-4 py-3 rounded-xl bg-black border border-white/15 text-white placeholder-zinc-600 text-sm focus:outline-none focus:border-white"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="prj-cat" className="block text-xs font-medium text-zinc-400 mb-1.5">
                        What are you building?
                      </label>
                      <select
                        id="prj-cat"
                        value={consultationData.category}
                        onChange={(e) => setConsultationData({ ...consultationData, category: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-black border border-white/15 text-white text-sm focus:outline-none focus:border-white"
                      >
                        <option>Online Store / E-Commerce</option>
                        <option>Local Business / Salon / Clinic Website</option>
                        <option>Restaurant QR Ordering / Booking</option>
                        <option>AI Chatbot / Voice Assistant</option>
                        <option>Custom Web Application</option>
                      </select>
                    </div>
                    <div>
                      <label htmlFor="prj-email" className="block text-xs font-medium text-zinc-400 mb-1.5">
                        Email address (optional)
                      </label>
                      <input
                        id="prj-email"
                        type="email"
                        value={consultationData.email}
                        onChange={(e) => setConsultationData({ ...consultationData, email: e.target.value })}
                        placeholder="you@company.com"
                        className="w-full px-4 py-3 rounded-xl bg-black border border-white/15 text-white placeholder-zinc-600 text-sm focus:outline-none focus:border-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="prj-brief" className="block text-xs font-medium text-zinc-400 mb-1.5">
                      Project requirements or reference site
                    </label>
                    <textarea
                      id="prj-brief"
                      rows={3}
                      value={consultationData.brief}
                      onChange={(e) => setConsultationData({ ...consultationData, brief: e.target.value })}
                      placeholder="Tell us which case study is closest to your vision..."
                      className="w-full px-4 py-3 rounded-xl bg-black border border-white/15 text-white placeholder-zinc-600 text-sm focus:outline-none focus:border-white"
                    />
                  </div>

                  <ShimmerButton
                    type="submit"
                    disabled={isSubmitting}
                    background="#FFFFFF"
                    shimmerColor="#FFFFFF"
                    borderRadius="12px"
                    className="w-full py-3.5 text-sm font-semibold disabled:opacity-60"
                  >
                    <span>{isSubmitting ? 'Sending inquiry...' : 'Send Inquiry'}</span>
                    <ArrowRightIcon size={15} />
                  </ShimmerButton>
                </form>
              )}
          </div>
        </ScrollReveal>
      </section>

      <Footer />
    </div>
  );
}

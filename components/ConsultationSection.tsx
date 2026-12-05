'use client';

import React, { useState } from 'react';
import { WhatsAppIcon, CheckIcon } from '@/components/icons';

interface ConsultationSectionProps {
  id?: string;
  badge?: string;
  title?: string;
  subtitle?: string;
  sourceLabel?: string;
  defaultCategory?: string;
}

export default function ConsultationSection({
  id = 'agency-consultation',
  badge = 'Free 15-Minute Consultation',
  title = 'Tell us what you need built',
  subtitle = 'Share your name, phone number, and a brief note about your business. We reply with a clear plan and pricing.',
  sourceLabel = 'Home Page Consultation Form',
  defaultCategory = 'Online Store',
}: ConsultationSectionProps) {
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    category: defaultCategory,
    brief: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const clientFormPromise = fetch(
        'https://formsubmit.co/ajax/5cad712093b2a075287e42a8f95b132e',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            _subject: `New Dev Hub Lead: ${formData.name} (${formData.category})`,
            _template: 'table',
            _captcha: 'false',
            Client_Name: formData.name,
            Phone_WhatsApp: formData.phone,
            Email_Address: formData.email || 'Not provided',
            Selected_Solution: formData.category,
            Project_Notes: formData.brief || 'No notes provided',
            Source_Page: sourceLabel,
            Submitted_At: new Date().toLocaleString(),
          }),
        }
      ).catch((err) => console.error('Client FormSubmit error:', err));

      const apiPromise = fetch('/api/inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          source: sourceLabel,
        }),
      }).catch((err) => console.error('Server API error:', err));

      await Promise.allSettled([clientFormPromise, apiPromise]);
    } catch (err) {
      console.error('Submission error:', err);
    } finally {
      setIsSubmitting(false);
      setSubmitted(true);
    }
  };

  const inputClass =
    'w-full px-3.5 py-2.5 rounded-xl bg-white/85 border border-black/15 text-neutral-950 text-sm placeholder:text-neutral-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 focus-visible:bg-white transition-colors';

  return (
    <section
      id={id}
      className="relative py-16 sm:py-20 px-4 sm:px-6 bg-white/45 backdrop-blur-md border-t border-black/10 scroll-mt-20"
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        <div className="lg:col-span-5 space-y-4">
          <p className="text-xs font-mono uppercase tracking-[0.14em] text-neutral-500">
            {badge}
          </p>
          <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-neutral-950 text-balance">
            {title}
          </h2>
          <p className="text-sm text-neutral-600 leading-relaxed">{subtitle}</p>

          <div className="pt-4 border-t border-black/10 space-y-2.5 text-xs text-neutral-600">
            <div className="flex items-center justify-between">
              <span className="text-neutral-500">Direct Email</span>
              <a
                href="mailto:admindevvhubb@gmail.com"
                className="font-mono text-neutral-950 hover:underline"
              >
                admindevvhubb@gmail.com
              </a>
            </div>
            <div className="flex items-center justify-between gap-4">
              <span className="text-neutral-500">Phone &amp; WhatsApp</span>
              <div className="text-right font-mono text-neutral-950 space-y-0.5">
                <div>
                  <a href="tel:+916395092413" className="hover:underline">
                    +91 63950 92413
                  </a>
                </div>
                <div>
                  <a href="tel:+919568240334" className="hover:underline">
                    +91 95682 40334
                  </a>
                </div>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-neutral-500">Standard Launch</span>
              <span className="font-medium text-neutral-950">48 hours</span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 p-5 sm:p-8 rounded-2xl glass-light">
          {submitted ? (
            <div aria-live="polite" className="py-8 text-center space-y-4">
              <div className="w-11 h-11 rounded-xl bg-neutral-950 text-white flex items-center justify-center mx-auto">
                <CheckIcon size={20} aria-hidden="true" />
              </div>
              <h3 className="text-lg font-semibold text-neutral-950">
                Inquiry sent successfully
              </h3>
              <p className="text-sm text-neutral-600 max-w-md mx-auto leading-relaxed">
                Thank you, <strong className="text-neutral-950">{formData.name}</strong>. Your message has been delivered to{' '}
                <span className="font-mono text-neutral-950">admindevvhubb@gmail.com</span>. Founders Hassan &amp; Shariq will respond shortly.
              </p>

              <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({
                      name: '',
                      phone: '',
                      email: '',
                      category: defaultCategory,
                      brief: '',
                    });
                  }}
                  className="px-4 py-2 rounded-xl bg-white border border-black/15 hover:border-black/30 text-neutral-900 text-xs font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950"
                >
                  Send another inquiry
                </button>
                <a
                  href={`https://wa.me/916395092413?text=${encodeURIComponent(
                    `Hi Dev Hub! I just submitted an inquiry on the website.\n\nName: ${formData.name}\nPhone: ${formData.phone}\nLooking for: ${formData.category}\nDetails: ${formData.brief || 'Please share details'}`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-neutral-950 hover:bg-neutral-800 text-white text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950"
                >
                  <WhatsAppIcon size={14} aria-hidden="true" />
                  <span>Message on WhatsApp</span>
                </a>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor={`${id}-name`} className="block text-xs font-medium text-neutral-800 mb-1.5">
                    Your Name
                  </label>
                  <input
                    id={`${id}-name`}
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder="Rahul Sharma…"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor={`${id}-phone`} className="block text-xs font-medium text-neutral-800 mb-1.5">
                    WhatsApp or Phone Number
                  </label>
                  <input
                    id={`${id}-phone`}
                    name="phone"
                    type="tel"
                    inputMode="tel"
                    required
                    autoComplete="tel"
                    placeholder="+91 98765 43210…"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor={`${id}-email`} className="block text-xs font-medium text-neutral-800 mb-1.5">
                    Email Address (Optional)
                  </label>
                  <input
                    id={`${id}-email`}
                    name="email"
                    type="email"
                    autoComplete="email"
                    spellCheck={false}
                    placeholder="you@business.com…"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor={`${id}-category`} className="block text-xs font-medium text-neutral-800 mb-1.5">
                    Solution Type
                  </label>
                  <select
                    id={`${id}-category`}
                    name="category"
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    style={{ backgroundColor: '#ffffff', color: '#09090b' }}
                    className={inputClass}
                  >
                    <option value="Online Store">Online Store / E-Commerce Website</option>
                    <option value="Local Business Website">Local Shop, Clinic, Cafe or Salon</option>
                    <option value="Software & QR Ordering">Restaurant QR Menu / Booking System</option>
                    <option value="Custom AI Agent">AI Chatbot / Customer Support Bot</option>
                    <option value="Custom Project">Custom Business System</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor={`${id}-brief`} className="block text-xs font-medium text-neutral-800 mb-1.5">
                  Project Details
                </label>
                <textarea
                  id={`${id}-brief`}
                  name="brief"
                  rows={3}
                  placeholder="Describe what your business does and what pages or features you want…"
                  value={formData.brief}
                  onChange={(e) => setFormData({ ...formData, brief: e.target.value })}
                  className={inputClass}
                />
              </div>

              <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-6 py-2.5 rounded-xl bg-neutral-950 hover:bg-neutral-800 text-white text-sm font-semibold transition-colors cursor-pointer active:scale-95 disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 focus-visible:ring-offset-2"
                >
                  {isSubmitting ? 'Sending inquiry…' : 'Send Inquiry'}
                </button>

                <a
                  href="https://wa.me/916395092413?text=Hi%20Dev%20Hub!%20I%20would%20like%20to%20discuss%20a%20project."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-neutral-800 hover:underline rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950"
                >
                  <WhatsAppIcon size={14} aria-hidden="true" />
                  <span>Or message on WhatsApp (+91 63950 92413)</span>
                </a>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

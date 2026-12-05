'use client';

import React, { useState, useMemo } from 'react';
import Navbar from '@/components/Navbar';
import PersistentBackground from '@/components/PersistentBackground';
import Cylinder3DCarousel from '@/components/Cylinder3DCarousel';
import ConsultationSection from '@/components/ConsultationSection';
import Footer from '@/components/Footer';
import { AGENCY_PROJECTS, ProjectShowcaseItem } from '@/data/agencyShowcase';
import { ExternalLinkIcon, WhatsAppIcon } from '@/components/icons';

export default function ProjectsPage() {
  const [activeFilter, setActiveFilter] = useState<string>('all');

  const filterTabs = [
    { id: 'all', label: 'All Projects', count: AGENCY_PROJECTS.length },
    {
      id: 'wellness',
      label: 'Health & Fitness',
      count: AGENCY_PROJECTS.filter(
        (p) => p.industryTag.includes('FITNESS') || p.industryTag.includes('HEALTHCARE')
      ).length,
    },
    {
      id: 'realestate',
      label: 'Real Estate',
      count: AGENCY_PROJECTS.filter((p) => p.industryTag.includes('REAL ESTATE')).length,
    },
    {
      id: 'travel',
      label: 'Travel & Expeditions',
      count: AGENCY_PROJECTS.filter((p) => p.industryTag.includes('TRAVEL')).length,
    },
    {
      id: 'education',
      label: 'Education',
      count: AGENCY_PROJECTS.filter((p) => p.industryTag.includes('EDUCATION')).length,
    },
  ];

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'all') return AGENCY_PROJECTS;
    if (activeFilter === 'wellness') {
      return AGENCY_PROJECTS.filter(
        (p) => p.industryTag.includes('FITNESS') || p.industryTag.includes('HEALTHCARE')
      );
    }
    if (activeFilter === 'realestate') {
      return AGENCY_PROJECTS.filter((p) => p.industryTag.includes('REAL ESTATE'));
    }
    if (activeFilter === 'travel') {
      return AGENCY_PROJECTS.filter((p) => p.industryTag.includes('TRAVEL'));
    }
    if (activeFilter === 'education') {
      return AGENCY_PROJECTS.filter((p) => p.industryTag.includes('EDUCATION'));
    }
    return AGENCY_PROJECTS;
  }, [activeFilter]);

  return (
    <div className="relative min-h-screen bg-transparent text-neutral-950 font-sans selection:bg-neutral-950 selection:text-white">
      <PersistentBackground overlay="subtle" />
      <Navbar />

      <main id="main-content">
        {/* Header */}
        <section className="relative z-10 pt-10 sm:pt-14 pb-8 px-4 sm:px-6 border-b border-black/10 bg-white/55 backdrop-blur-xl">
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div className="max-w-2xl">
                <p className="text-xs font-mono uppercase tracking-[0.14em] text-neutral-500">
                  Client Portfolio
                </p>
                <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-950 mt-1.5 text-balance">
                  Live websites, stores, and AI tools built for clients
                </h1>
                <p className="text-sm text-neutral-600 mt-2.5 leading-relaxed">
                  Every project below is a working system delivered by Dev Hub. Click any card to inspect the live production site.
                </p>
              </div>

              <div className="grid grid-cols-3 rounded-2xl glass-light divide-x divide-black/10 text-xs">
                <div className="px-4 py-3">
                  <div className="font-semibold text-neutral-950 tabular-nums">
                    {AGENCY_PROJECTS.length} Live
                  </div>
                  <div className="text-neutral-500 mt-0.5">Deployed sites</div>
                </div>
                <div className="px-4 py-3">
                  <div className="font-semibold text-neutral-950">48 Hours</div>
                  <div className="text-neutral-500 mt-0.5">Avg. turnaround</div>
                </div>
                <div className="px-4 py-3">
                  <div className="font-semibold text-neutral-950">100%</div>
                  <div className="text-neutral-500 mt-0.5">Client owned</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Featured 3D Carousel */}
        <div className="relative z-10 bg-white/35 backdrop-blur-sm">
          <Cylinder3DCarousel
            categoryKey="client-projects"
            categoryIndex="Live Work"
            title="Featured Client Websites"
            badge="Portfolio"
            subtitle="Drag left or right to preview websites launched for real businesses."
            items={AGENCY_PROJECTS}
            defaultDirection="left"
            actionLabel="Visit Live Site"
            openInNewTab={true}
          />
        </div>

        {/* Filter & Case Study Grid */}
        <section className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 pb-4 border-b border-black/10">
            <h2 className="text-xl sm:text-2xl font-semibold text-neutral-950">
              All Client Case Studies
            </h2>

            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1 sm:flex-wrap">
              {filterTabs.map((tab) => {
                const isActive = activeFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveFilter(tab.id)}
                    className={`flex-shrink-0 px-3.5 py-1.5 rounded-xl text-xs font-medium transition-all active:scale-95 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 ${
                      isActive
                        ? 'bg-neutral-950 text-white shadow-sm'
                        : 'bg-white/80 backdrop-blur-md text-neutral-800 hover:bg-white border border-black/10'
                    }`}
                  >
                    <span>{tab.label}</span>
                    <span
                      className={`ml-1.5 text-[11px] tabular-nums ${
                        isActive ? 'text-white/75' : 'text-neutral-400'
                      }`}
                    >
                      ({tab.count})
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filteredProjects.map((project: ProjectShowcaseItem) => (
              <div
                key={project.id}
                className="group rounded-2xl glass-light hover:border-black/30 transition-colors overflow-hidden flex flex-col justify-between"
              >
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-neutral-100 border-b border-black/8">
                  <img
                    src={project.previewImage}
                    alt={project.name}
                    width={800}
                    height={450}
                    className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />

                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                    <span className="px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-neutral-950/90 backdrop-blur-md text-white">
                      {project.badge}
                    </span>
                    <span className="px-2.5 py-1 rounded-lg text-[11px] font-mono bg-white/90 backdrop-blur-md text-neutral-950 border border-black/10">
                      {project.turnaround}
                    </span>
                  </div>
                </div>

                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between min-w-0">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs text-neutral-500 mb-1">
                      <span className="truncate">{project.clientName}</span>
                      <span className="font-mono text-neutral-900 flex-shrink-0">
                        {project.industryTag}
                      </span>
                    </div>

                    <h3 className="text-lg font-semibold text-neutral-950">
                      {project.name}
                    </h3>
                    <p className="text-xs font-medium text-neutral-700 mt-1">{project.headline}</p>
                    <p className="text-xs sm:text-sm text-neutral-600 mt-2.5 leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-black/8 grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {project.metrics.map((metric, i) => (
                      <div
                        key={i}
                        className="px-3 py-2 rounded-lg bg-white/75 border border-black/10 text-xs font-medium text-neutral-900 truncate"
                      >
                        {metric}
                      </div>
                    ))}
                  </div>

                  <div className="mt-5 pt-4 border-t border-black/8 grid grid-cols-2 sm:flex sm:flex-row items-center gap-2.5">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="sm:flex-1 py-2.5 px-3 sm:px-4 rounded-xl bg-neutral-950 hover:bg-neutral-800 text-white text-xs font-semibold text-center transition-colors inline-flex items-center justify-center gap-1.5 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950"
                    >
                      <span>Visit Site</span>
                      <ExternalLinkIcon size={13} aria-hidden="true" />
                    </a>

                    <a
                      href={`https://wa.me/916395092413?text=Hi%20Dev%20Hub!%20I%20would%20like%20a%20website%20similar%20to%20${encodeURIComponent(
                        project.name
                      )}.`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="sm:w-auto py-2.5 px-3 sm:px-4 rounded-xl bg-white/85 hover:bg-white text-neutral-950 border border-black/15 text-xs font-medium transition-colors inline-flex items-center justify-center gap-1.5 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950"
                    >
                      <WhatsAppIcon size={14} aria-hidden="true" />
                      <span>Ask Similar</span>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <ConsultationSection
          id="projects-consultation"
          badge="Start Your Project"
          title="Want something similar for your business?"
          subtitle="Share the project you liked and what your business offers. We will reply with pricing and timeline."
          sourceLabel="Client Projects Page Consultation Form"
        />
      </main>

      <Footer />
    </div>
  );
}

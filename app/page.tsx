'use client';

import React from 'react';
import HeroPortalSection from '@/components/HeroPortalSection';
import BuildingBlocksSection from '@/components/BuildingBlocksSection';
import Cylinder3DCarousel from '@/components/Cylinder3DCarousel';
import PersistentBackground from '@/components/PersistentBackground';
import VisualBlocksExplainer from '@/components/VisualBlocksExplainer';
import ConsultationSection from '@/components/ConsultationSection';
import Footer from '@/components/Footer';
import { AGENCY_SERVICES_ITEMS } from '@/data/agencyShowcase';

export default function HomePage() {
  return (
    <div className="relative min-h-screen bg-transparent text-neutral-950 font-sans selection:bg-neutral-950 selection:text-white">
      <PersistentBackground overlay="subtle" />

      <HeroPortalSection />

      <main id="main-content">
        <BuildingBlocksSection />

        <VisualBlocksExplainer />

        <div className="relative z-10 bg-white/35 backdrop-blur-md">
          <Cylinder3DCarousel
            categoryKey="services"
            categoryIndex="Solutions"
            title="Explore live categories"
            badge="Interactive"
            subtitle="Drag sideways or select a card to browse ready-made designs for your industry."
            items={AGENCY_SERVICES_ITEMS}
            defaultDirection="left"
            actionLabel="Open Category"
            openInNewTab={false}
          />
        </div>

        <ConsultationSection
          id="agency-consultation"
          badge="48-Hour Delivery"
          title="Start your website or software project"
          subtitle="Leave your contact details and tell us what you run. We reply directly with timeline and pricing."
          sourceLabel="Home Page Consultation Form"
        />
      </main>

      <Footer />
    </div>
  );
}

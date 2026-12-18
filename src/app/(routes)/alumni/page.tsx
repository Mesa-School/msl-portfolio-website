import type { Metadata } from 'next';

import {
  AlumniCTA,
  AlumniFAQ,
  AlumniHero,
  AlumniSpotlight,
  CampusMoment,
  DemoDay,
  HowItWorks,
  MoreStories,
  OperatorEdge,
  WhatYouGet,
} from '@/components/Alumni/AlumniSections';
import { VenturePartners } from '@/components/OurStartups/VenturePartners';
import { PortfolioImpact } from '@/components/OurStartups/PortfolioImpact';
import { fontVariables } from '@/components/portfoliodetailed-revamp/fonts';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata(
  'Come back and build',
  'For Mesa alumni in operator jobs: come back to Mesa Startup Lab and build your company, with a senior founder as mentor, AI credits, grants and 150+ VCs on campus.',
  '/alumni',
  // Link previews (WhatsApp, LinkedIn, X) show the page's hero.
  { url: '/og/alumni.jpg', alt: 'Mesa Startup Lab for alumni: You left to learn how it’s built. Come back and build it.' },
);

/** Pitch to Mesa alumni working operator jobs: come back and build with MSL. */
export default function AlumniPage() {
  return (
    <div className={`${fontVariables} min-h-screen bg-msl-page px-4 font-body text-white sm:px-8 lg:px-16`}>
      <div className="mx-auto w-full max-w-6xl">
        <AlumniHero />
        <AlumniSpotlight />
        <OperatorEdge />
        <MoreStories />
        <WhatYouGet />
        <div className="mt-28">
          <VenturePartners />
        </div>
        <CampusMoment />
        <div className="mt-28">
          <PortfolioImpact />
        </div>
        <HowItWorks />
        <DemoDay />
        <AlumniFAQ />
        <AlumniCTA />
      </div>
    </div>
  );
}

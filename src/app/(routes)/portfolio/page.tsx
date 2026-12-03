import type { Metadata } from 'next';

import { OurStartupsHeader } from '@/components/OurStartups/OurStartupsHeader';
import { PortfolioFilters } from '@/components/OurStartups/PortfolioFilters';
import { StartupOverviewGrid } from '@/components/OurStartups/StartupOverviewGrid';
import { PortfolioImpact } from '@/components/OurStartups/PortfolioImpact';
import { InvestorCTA } from '@/components/OurStartups/InvestorCTA';
import { InTheNews } from '@/components/OurStartups/InTheNews';
import { VenturePartners } from '@/components/OurStartups/VenturePartners';
import { PortfolioFilterProvider } from '@/contexts/PortfolioFilterContext';
import { fetchStartupsAction } from '@/actions/fetchStartups';
import { trackBySlug } from '@/lib/track';
import { buildPortfolioMetadata } from '@/lib/portfolioMeta';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

type PageProps = {
  searchParams: Promise<{ track?: string }>;
};

export async function generateMetadata(
  { searchParams }: PageProps,
): Promise<Metadata> {
  const { track } = await searchParams;
  return buildPortfolioMetadata(track);
}

const OurStartupsPage = async ({ searchParams }: PageProps) => {
  const { track } = await searchParams;
  const entry = trackBySlug(track);
  const tracksForApi = entry ? [entry.apiValue] : [];

  const { startups, pagination } = await fetchStartupsAction(1, [], tracksForApi);

  return (
    <PortfolioFilterProvider initialTracks={tracksForApi}>
      <main className="min-h-screen bg-msl-page text-white px-4 sm:px-8 lg:px-16">
        <div className="mx-auto w-full max-w-6xl">
          <OurStartupsHeader subtitle="A first look at the founders building with Mesa." />
          <PortfolioImpact />

          {/* Filters sit with the grid they control, below the hero and track record */}
          <section aria-label="Explore the portfolio" className="mt-20 scroll-mt-28" id="startups">
            <div className="mb-6 flex flex-col items-center gap-2 text-center">
              <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-white/45">
                The portfolio
              </span>
              <h2 className="text-[clamp(26px,3.4vw,40px)] font-semibold leading-tight tracking-[-0.03em] text-white">
                Meet the startups
              </h2>
            </div>
            <PortfolioFilters showBusinessModelFilter />
          </section>

          <StartupOverviewGrid
            initialStartups={startups}
            initialPagination={pagination}
          />
          <InTheNews />
          <VenturePartners />
          <InvestorCTA />
        </div>
      </main>
    </PortfolioFilterProvider>
  );
};

export default OurStartupsPage;

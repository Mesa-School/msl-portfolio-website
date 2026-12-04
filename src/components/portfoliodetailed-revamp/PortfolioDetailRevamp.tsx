import { Lock } from 'lucide-react';

import type { StartupData } from './types';
import { fontVariables } from './fonts';
import { BannerCard } from './BannerCard';
import { IdentityRow } from './IdentityRow';
import { BriefAndEdge } from './BriefAndEdge';
import { PitchAndBuilders } from './PitchAndBuilders';
import { InterestDialog, InterestTrigger } from './InterestDialog';
import { TeaserHighlights } from './TeaserHighlights';

/**
 * Investor teaser for one startup: who they are, what they're building and who
 * the founders are. Metrics, market sizing, "why now" and the photo gallery are
 * intentionally left out (portfolio revamp): investors who want depth reach out.
 * StatsGrid, OpportunitySection, WhyNowSection, KeywordsMarquee and FieldNotes
 * still exist in this folder if any of them need to come back.
 */
export const PortfolioDetailRevamp = ({ data }: { data: StartupData }) => {
  const brand = data.brand;

  const themeStyle = {
    '--brand-primary': brand.primary,
    '--brand-accent': brand.accent,
    '--brand-ink': brand.ink,
  } as React.CSSProperties;

  return (
    <div
      style={themeStyle}
      className={`${fontVariables} relative min-h-screen bg-msl-page text-white overflow-x-hidden font-body`}
    >
      <div className="relative mx-auto max-w-6xl px-4 sm:px-8 lg:px-12 pt-24">
        <section className="mt-2">
          <BannerCard
            startupName={data.startup_name}
            companyLogo={data.company_logo}
            companyHeaderImage={data.company_header_image}
            sectorName={data.sector.name}
            brand={brand}
            startupWebsite={data.startup_website}
            socialLinks={data.social_media_links}
            founderVideo={data.founder_video}
          />
          <IdentityRow
            tagline={data.tagline}
            twoLiner={data.two_liner}
            brand={brand}
          />
          <TeaserHighlights
            slug={data.slug}
            serviceTrack={data.service_track}
            sectorName={data.sector.name !== 'N/A' ? data.sector.name : null}
            brand={brand}
          />
        </section>

        <BriefAndEdge
          briefDescription={data.brief_description}
          productExcitement={data.product_excitement}
          brand={brand}
        />

        <PitchAndBuilders
          founderVideo={data.founder_video}
          founders={data.founders}
          brand={brand}
        />
      </div>

      {/* Kept as a direct child of the page wrapper (where it has always been) so
          Radix's generated ids match between server and client render. */}
      <InterestDialog
          startupName={data.startup_name}
          startupSlug={data.slug}
          brand={brand}
        >
        <div className="relative mx-auto max-w-6xl px-4 sm:px-8 lg:px-12 pb-16">
          <section className="relative mt-20 overflow-hidden rounded-3xl border border-white/[0.08] bg-msl-card px-6 py-12 text-center sm:px-12 sm:py-14">
            <div
              aria-hidden
              className="pointer-events-none absolute left-1/2 top-0 h-56 w-[560px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-40 blur-[100px]"
              style={{ background: brand.primary }}
            />
            <div className="relative mx-auto flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.05]">
              <Lock className="h-4 w-4 text-white/70" />
            </div>
            <h2 className="relative mx-auto mt-5 max-w-xl text-2xl font-semibold leading-tight tracking-[-0.02em] text-white sm:text-3xl">
              Traction, numbers and round details are shared on request
            </h2>
            <p className="relative mx-auto mt-3 max-w-md text-sm leading-relaxed text-white/55">
              Tell us a little about yourself and the Mesa team will follow up
              with the full picture on {data.startup_name} and an intro to the founders.
            </p>
            <InterestTrigger asChild>
              <button
                type="button"
                className="relative mt-7 inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition hover:scale-[1.03]"
                style={{ background: brand.primary, color: brand.ink }}
              >
                Request the full picture
              </button>
            </InterestTrigger>
          </section>
        </div>
      </InterestDialog>
    </div>
  );
};

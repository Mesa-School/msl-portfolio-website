import type { Metadata } from 'next';

import { trackBySlug } from '@/lib/track';
import { buildPageMetadata as base, type PageImage } from '@/lib/seo';

export const PORTFOLIO_DESCRIPTION =
  'Explore the Mesa Startup Lab portfolio — student- and early-stage founders building across AI, consumer brands and services.';

/**
 * Link-preview image (WhatsApp, LinkedIn, Slack…): a 1200×630 screenshot of the
 * page's first screen. Retake it when the hero or the headline numbers change.
 */
export const PORTFOLIO_PREVIEW_IMAGE: PageImage = {
  url: '/og/portfolio.jpg',
  alt: 'Mesa Startup Lab portfolio: ₹60Cr raised, 50+ startups incubated, ₹66Cr ARR',
};

/**
 * Pure metadata builder for the portfolio route.
 * - valid ?track=<slug>  -> per-track title + self canonical
 * - junk ?track=<other>  -> base title, canonical /portfolio, noindex
 * - no param             -> base title + /portfolio canonical
 */
export function buildPortfolioMetadata(rawTrack?: string | null): Metadata {
  const hasParam = typeof rawTrack === 'string' && rawTrack.length > 0;
  const entry = trackBySlug(rawTrack);

  if (entry) {
    return base(
      entry.label,
      entry.description,
      `/portfolio?track=${entry.slug}`,
      PORTFOLIO_PREVIEW_IMAGE,
    );
  }

  const meta = base('Startup Portfolio', PORTFOLIO_DESCRIPTION, '/portfolio', PORTFOLIO_PREVIEW_IMAGE);

  if (hasParam) {
    // unknown junk param — keep crawlers off infinite param URLs
    meta.robots = { index: false, follow: true };
  }

  return meta;
}

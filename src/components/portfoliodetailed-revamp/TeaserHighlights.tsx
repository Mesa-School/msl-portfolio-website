import { Sparkles } from 'lucide-react';

import { fundingLabel, highlightFor } from '@/data/portfolioHighlights';
import { trackShortLabel } from '@/lib/track';
import type { Brand } from './types';

type TeaserHighlightsProps = {
  slug: string;
  serviceTrack?: string | null;
  sectorName?: string | null;
  brand: Brand;
};

/** The standout banner (if any) plus the same tags as the portfolio card. */
export const TeaserHighlights = ({ slug, serviceTrack, sectorName, brand }: TeaserHighlightsProps) => {
  const highlight = highlightFor(slug);
  const track = trackShortLabel(serviceTrack);
  const funded = fundingLabel(highlight);
  const tags = [
    track,
    sectorName,
    ...(highlight.businessModel ?? []),
    highlight.preRevenue ? 'Pre-revenue' : null,
    highlight.capital === 'bootstrapped' ? 'Bootstrapped' : null,
    highlight.capital === 'vc-fundable' ? 'VC-fundable' : null,
  ].filter(Boolean) as string[];

  if (!funded && !highlight.banner && tags.length === 0) return null;

  return (
    <div className="mt-8 flex flex-col gap-4">
      {funded && (
        <div className="inline-flex items-center gap-2.5 self-start rounded-xl border border-emerald-300/60 bg-emerald-400/15 px-4 py-3 shadow-[0_0_40px_-12px_rgba(52,211,153,0.6)]">
          <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-300 shadow-[0_0_10px_rgba(110,231,183,0.9)]" />
          <span className="text-base font-semibold text-white sm:text-lg">{funded}</span>
        </div>
      )}
      {highlight.banner && (
        <div
          className="inline-flex items-center gap-2.5 self-start rounded-xl border px-4 py-3"
          style={{
            borderColor: `color-mix(in srgb, ${brand.primary} 45%, transparent)`,
            background: `color-mix(in srgb, ${brand.primary} 14%, transparent)`,
          }}
        >
          <Sparkles className="h-4 w-4 shrink-0" style={{ color: brand.accent }} />
          <span className="text-base font-semibold text-white sm:text-lg">{highlight.banner}</span>
        </div>
      )}
      {tags.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <span
              key={tag}
              className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 text-xs text-white/70"
            >
              {tag}
            </span>
          ))}
        </div>
      )}
    </div>
  );
};

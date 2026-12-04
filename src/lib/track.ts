export type TrackSlug = 'ai' | 'consumer' | 'services';

export interface TrackEntry {
  /** URL slug used in ?track=<slug> */
  slug: TrackSlug;
  /** Older slugs that still resolve to this track, so existing links keep working. */
  legacySlugs: readonly string[];
  /**
   * Value the startups API expects for service_track filtering. The CRM still
   * stores the old names ("D2C Track", "Services Track"); only the labels we
   * show have changed.
   */
  apiValue: string;
  /** Full label, used for the <title> and page metadata */
  label: string;
  /** Short label for tabs and card badges */
  shortLabel: string;
  /** Per-track meta description (<=160 chars) */
  description: string;
}

export const TRACKS: readonly TrackEntry[] = [
  {
    slug: 'ai',
    legacySlugs: [],
    apiValue: 'AI Track',
    label: 'AI Track',
    shortLabel: 'AI',
    description:
      "Mesa Startup Lab's AI Track — student and early-stage founders building AI-first startups, from applied ML to AI-native products.",
  },
  {
    slug: 'consumer',
    legacySlugs: ['d2c'],
    apiValue: 'D2C Track',
    label: 'Consumer Track',
    shortLabel: 'Consumer',
    description:
      "Mesa Startup Lab's Consumer Track — founders building consumer brands and consumer tech across India.",
  },
  {
    slug: 'services',
    legacySlugs: ['consumer-services'],
    apiValue: 'Services Track',
    label: 'Services Track',
    shortLabel: 'Services',
    description:
      "Mesa Startup Lab's Services Track — founders building service-led businesses.",
  },
];

export function trackBySlug(slug?: string | null): TrackEntry | null {
  if (!slug) return null;
  return (
    TRACKS.find((track) => track.slug === slug || track.legacySlugs.includes(slug)) ??
    null
  );
}

/** Display label for a raw API service_track value, e.g. "D2C Track" -> "Consumer". */
export function trackShortLabel(apiValue?: string | null): string | null {
  if (!apiValue) return null;
  return TRACKS.find((track) => track.apiValue === apiValue)?.shortLabel ?? apiValue;
}

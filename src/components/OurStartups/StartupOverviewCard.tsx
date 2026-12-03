'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Lock, Sparkles } from 'lucide-react';

import { Skeleton } from '@/components/ui/skeleton';
import { Spinner } from '@/components/ui/spinner';
import ImageWithSkeleton from '@/components/ui/ImageWithSkeleton';
import { trackShortLabel } from '@/lib/track';
import { cardFunding, highlightFor } from '@/data/portfolioHighlights';

type Founder = {
  id: number | string;
  name: string;
  designation?: string | null;
};

export type Startup = {
  id: number | string;
  documentId: string;
  slug?: string | null;
  name: string;
  summary: string;
  /** Short one-line pitch; the card prefers this over the longer summary. */
  tagline?: string | null;
  /** For startups not in the CRM: the card opens this URL in a new tab instead of a detail page. */
  externalHref?: string | null;
  /** The company's own website; the card opens it in a new tab. */
  website?: string | null;
  /** Building in stealth: shows a lock instead of a logo and links to "Get in touch". */
  stealth?: boolean;
  location?: string | null;
  cohort?: string | null;
  sectorName?: string | null;
  serviceTrack?: string | null;
  logoUrl?: string | null;
  brandPrimary?: string | null;
  founders: Founder[];
};

type StartupOverviewCardProps = {
  startup: Startup;
  index: number;
  isLoading?: boolean;
  basePath?: string;
};

const renderInitials = (name: string) =>
  name
    .split(' ')
    .map((word) => word.charAt(0).toUpperCase())
    .slice(0, 2)
    .join('');

const Tag = ({ children, tone = 'default' }: { children: React.ReactNode; tone?: 'default' | 'accent' }) => (
  <span
    className={
      tone === 'accent'
        ? 'rounded-md bg-emerald-400/15 px-2.5 py-1 text-xs font-medium text-emerald-200'
        : 'rounded-md bg-white/[0.07] px-2.5 py-1 text-xs text-white/70'
    }
  >
    {children}
  </span>
);

const CardSkeleton = () => (
  <article className="flex h-full flex-col gap-4">
    <Skeleton className="aspect-[16/9] w-full rounded-xl bg-white/[0.05]" />
    <Skeleton className="h-6 w-36 rounded-md bg-white/[0.06]" />
    <div className="flex flex-col gap-2">
      <Skeleton className="h-3.5 w-full rounded bg-white/[0.06]" />
      <Skeleton className="h-3.5 w-2/3 rounded bg-white/[0.06]" />
    </div>
    <div className="flex gap-2">
      <Skeleton className="h-6 w-14 rounded-md bg-white/[0.06]" />
      <Skeleton className="h-6 w-24 rounded-md bg-white/[0.06]" />
    </div>
  </article>
);

/**
 * Teaser card in the Antler format: a big logo panel, then name, one line and
 * a few tags underneath. Deliberately no metrics — a standout number, when
 * there is one, sits on the panel as a badge; everything else is a reason for
 * investors to get in touch.
 */
export const StartupOverviewCard = ({
  startup,
  isLoading = false,
  basePath = '/portfolio',
}: StartupOverviewCardProps) => {
  const [isNavigating, setIsNavigating] = useState(false);

  if (isLoading) return <CardSkeleton />;

  const highlight = highlightFor(startup.slug);
  const track = trackShortLabel(startup.serviceTrack);
  const pitch = startup.tagline?.trim() || startup.summary;
  // Where a click goes: stealth → "Get in touch"; otherwise the company's own
  // website, then any external story link, and finally our teaser page.
  const outbound = startup.stealth ? null : (startup.website ?? startup.externalHref ?? null);
  const isExternal = Boolean(outbound);
  const detailHref = startup.stealth
    ? '/portfolio#contact'
    : (outbound ?? (startup.slug ? `${basePath}/${startup.slug}` : null));
  const brand = startup.brandPrimary || 'var(--color-msl-accent)';
  // Badge = round stage ("Seed"); line under the name = backer and amount.
  const fundingInfo = cardFunding(highlight);
  const funded = fundingInfo?.badge ?? null;
  const raised = fundingInfo?.raised ?? null;
  const backedBy = fundingInfo?.backedBy ?? null;

  const body = (
    <>
      {/* Logo panel */}
      <div
        className={`relative flex aspect-[16/9] w-full items-center justify-center overflow-hidden rounded-xl border transition-colors duration-300 ${
          funded
            ? 'border-emerald-300/35 shadow-[0_0_24px_-14px_rgba(52,211,153,0.45)] group-hover:border-emerald-300/60'
            : 'border-emerald-400/15 group-hover:border-emerald-300/50'
        }`}
        style={{
          // Mesa green wash (the same accent as the hero), fading to near-black.
          background:
            'radial-gradient(120% 100% at 50% 0%, color-mix(in srgb, var(--color-msl-accent) 70%, transparent) 0%, color-mix(in srgb, var(--color-msl-accent) 18%, transparent) 55%, transparent 100%), linear-gradient(180deg, #0c1713 0%, #070b0a 100%)',
        }}
      >
        {/* Faint grid, echoing the hero background */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              'linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)',
            backgroundSize: '28px 28px',
          }}
        />
        {/* Brand-colour glow behind the logo, stronger on hover */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-40 transition-opacity duration-500 group-hover:opacity-90"
          style={{
            background: `radial-gradient(40% 55% at 50% 55%, color-mix(in srgb, ${brand} 35%, transparent) 0%, transparent 70%)`,
          }}
        />

        <div className="relative h-20 w-20 overflow-hidden rounded-2xl bg-white shadow-[0_12px_30px_-10px_rgba(0,0,0,0.7)] ring-1 ring-white/10 transition-transform duration-500 group-hover:scale-[1.06] sm:h-24 sm:w-24">
          {startup.stealth ? (
            <div className="absolute inset-0 flex items-center justify-center bg-[radial-gradient(circle_at_30%_20%,#1f3a30,#05090a)]">
              <Lock className="h-8 w-8 text-emerald-300/90" />
            </div>
          ) : startup.logoUrl ? (
            <ImageWithSkeleton
              src={startup.logoUrl}
              alt={`${startup.name} logo`}
              fill
              sizes="96px"
              // Photos (startups not in the CRM) fill the tile; real logos are shown whole.
              className={isExternal ? "object-cover" : "object-contain"}
              skeletonClassName="rounded-2xl"
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center bg-msl-card">
              <span className="text-2xl font-semibold text-white/80">
                {renderInitials(startup.name)}
              </span>
            </div>
          )}
        </div>

        {funded && (
          <span className="absolute left-3 top-3 inline-flex max-w-[calc(100%-1.5rem)] items-center rounded-full border border-emerald-300/40 bg-[#07130e]/85 px-3 py-1 text-[11px] font-semibold tracking-[0.02em] text-emerald-200 backdrop-blur-md">
            <span className="truncate">{funded}</span>
          </span>
        )}

        {highlight.banner && (
          <span className={`absolute ${funded ? 'bottom-3' : 'top-3'} left-3 inline-flex max-w-[calc(100%-1.5rem)] items-center gap-1.5 rounded-md bg-black/60 px-2 py-1 text-[11px] font-medium text-white backdrop-blur-md`}>
            <Sparkles className="h-3 w-3 shrink-0 text-amber-200" />
            <span className="truncate">{highlight.banner}</span>
          </span>
        )}

        {detailHref && (
          <span className="absolute right-3 top-3 text-white/0 transition-colors duration-300 group-hover:text-white/80">
            {isNavigating ? <Spinner className="size-4 text-white/70" /> : <ArrowUpRight className="h-4 w-4" />}
          </span>
        )}
      </div>

      {/* Text */}
      <div className="flex flex-1 flex-col gap-2 pt-4">
        <h3 className="text-xl font-semibold leading-tight tracking-[-0.02em] text-white">
          {startup.name}
        </h3>
        {(raised || backedBy) && (
          <div className="-mt-1 flex flex-col gap-0.5">
            {raised && <p className="text-[13px] font-semibold text-emerald-300">{raised}</p>}
            {backedBy && <p className="text-[13px] font-medium text-emerald-200/70">{backedBy}</p>}
          </div>
        )}
        {/* Always two lines tall, so the tags line up across a row */}
        <p className="line-clamp-2 min-h-[2.75em] text-[15px] leading-snug text-white/55">{pitch}</p>

        <div className="mt-2 flex flex-wrap gap-1.5">
          {track && <Tag tone="accent">{track}</Tag>}
          {startup.sectorName && <Tag>{startup.sectorName}</Tag>}
          {highlight.businessModel?.map((model) => <Tag key={model}>{model}</Tag>)}
          {highlight.preRevenue && <Tag>Pre-revenue</Tag>}
          {highlight.capital === 'bootstrapped' && <Tag>Bootstrapped</Tag>}
          {highlight.capital === 'vc-fundable' && <Tag>VC-fundable</Tag>}
          {startup.cohort && <Tag>{startup.cohort}</Tag>}
        </div>
      </div>
    </>
  );

  const shell = 'group relative flex h-full flex-col text-white';

  if (!detailHref) {
    return <article className={shell}>{body}</article>;
  }

  return (
    <Link
      href={detailHref}
      {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      onClick={(e) => {
        if (isExternal) return;
        // Only show the spinner for same-tab navigation, not cmd/ctrl-click.
        if (!e.metaKey && !e.ctrlKey && !e.shiftKey && e.button === 0) {
          setIsNavigating(true);
        }
      }}
      aria-label={`View ${startup.name}`}
      className={`${shell} rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 focus-visible:ring-offset-4 focus-visible:ring-offset-msl-page`}
    >
      <article className="contents">{body}</article>
    </Link>
  );
};

/* eslint-disable @next/next/no-img-element -- press screenshots are hosted on invest.mesaschool.co.in */
import { ArrowUpRight } from 'lucide-react';

import { PRESS, PRESS_ALL_COVERAGE_URL, type PressItem } from '@/data/portfolioHighlights';

const PressCard = ({ item, hidden = false }: { item: PressItem; hidden?: boolean }) => {
  const card = (
    <figure className="group flex w-[280px] shrink-0 flex-col sm:w-[320px]" aria-hidden={hidden || undefined}>
      {/* Browser-window frame around the coverage screenshot */}
      <div className="overflow-hidden rounded-xl border border-white/10 bg-msl-card shadow-[0_24px_50px_-24px_rgba(0,0,0,0.9)] transition duration-300 group-hover:-translate-y-1 group-hover:border-emerald-300/40">
        <div className="flex h-8 items-center gap-1.5 border-b border-white/[0.08] bg-white/[0.04] px-3">
          <i className="h-2 w-2 rounded-full bg-white/20" />
          <i className="h-2 w-2 rounded-full bg-white/20" />
          <i className="h-2 w-2 rounded-full bg-white/20" />
          <span className="ml-2 truncate text-[10px] font-semibold text-white/55">{item.outlet}</span>
        </div>
        <div className="relative h-52 overflow-hidden bg-white sm:h-56">
          <img
            src={item.image}
            alt={item.headline}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover object-top transition duration-500 group-hover:scale-[1.03]"
          />
        </div>
      </div>
      <figcaption className="mt-3 flex flex-col gap-2 px-0.5">
        <div className="flex items-center justify-between gap-3">
          <span className="rounded-full bg-emerald-400/15 px-2.5 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-[0.16em] text-emerald-200">
            {item.kind}
          </span>
          <span className="truncate text-[11px] text-white/40">{item.date}</span>
        </div>
        <p className="line-clamp-2 text-sm leading-snug text-white/75">{item.headline}</p>
      </figcaption>
    </figure>
  );

  return item.href ? (
    <a href={item.href} target="_blank" rel="noopener noreferrer" className="contents">
      {card}
    </a>
  ) : (
    card
  );
};

/** Press coverage of Mesa founders, as a horizontally scrolling row. */
export const InTheNews = () => {
  if (PRESS.length === 0) return null;

  return (
    <section id="news" aria-label="In the news" className="mb-20 scroll-mt-28">
      <div className="mb-8 flex flex-col items-center gap-2 text-center">
        <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-white/45">Press</span>
        <h2 className="text-[clamp(26px,3.4vw,40px)] font-semibold leading-tight tracking-[-0.03em] text-white">
          In the <span className="font-display font-normal italic text-white/70">news</span>
        </h2>
        <p className="max-w-md text-sm text-white/50">Coverage of Mesa founders and their companies.</p>
      </div>

      {/* Slides left on its own (pauses on hover); edges fade in and out.
          Visitors who prefer reduced motion get a still row they can scroll. */}
      <div
        className="-mx-4 overflow-x-auto pt-2 pb-4 scrollbar-hide motion-safe:overflow-hidden sm:-mx-8 lg:-mx-16"
        style={{
          maskImage: 'linear-gradient(to right, transparent, black 4%, black 96%, transparent)',
          WebkitMaskImage: 'linear-gradient(to right, transparent, black 4%, black 96%, transparent)',
        }}
      >
        <div className="press-marquee flex w-max">
          {/* Two identical copies; the animation moves exactly one copy's width. */}
          {[0, 1].map((copy) => (
            <div key={copy} className="flex shrink-0 gap-5 pr-5">
              {PRESS.map((item) => (
                <PressCard key={`${copy}-${item.image}`} item={item} hidden={copy === 1} />
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="mt-6 flex justify-center">
        <a
          href={PRESS_ALL_COVERAGE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-300 transition hover:text-emerald-200"
        >
          See all coverage
          <ArrowUpRight className="h-4 w-4" />
        </a>
      </div>
    </section>
  );
};

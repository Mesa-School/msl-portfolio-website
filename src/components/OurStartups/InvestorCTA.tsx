import { ArrowUpRight } from 'lucide-react';

import { INVESTOR_CONTACT } from '@/data/portfolioHighlights';

/** End-of-page prompt: the cards are teasers, so send investors to the team for depth. */
export const InvestorCTA = () => {
  const href = `mailto:${INVESTOR_CONTACT.email}?subject=${encodeURIComponent(INVESTOR_CONTACT.subject)}`;

  return (
    <section id="contact" className="relative mb-24 scroll-mt-28 overflow-hidden rounded-3xl border border-white/[0.08] bg-msl-card px-6 py-12 text-center sm:px-12 sm:py-16">
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 h-64 w-[640px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-50 blur-[100px]"
        style={{ background: 'var(--color-msl-accent)' }}
      />
      <p className="relative font-mono text-[10px] uppercase tracking-[0.28em] text-white/45">
        For investors
      </p>
      <h2 className="relative mx-auto mt-4 max-w-2xl text-3xl font-semibold leading-tight tracking-[-0.03em] text-white sm:text-4xl">
        Want the full picture? <span className="font-display font-normal italic text-white/70">Talk to us.</span>
      </h2>
      <p className="relative mx-auto mt-4 max-w-lg text-sm leading-relaxed text-white/55 sm:text-base">
        These are teasers. We&apos;ll share traction, round details and founder
        intros for the companies that fit your thesis.
      </p>
      <a
        href={href}
        className="relative mt-8 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#060a0a] transition hover:scale-[1.03]"
      >
        Get in touch
        <ArrowUpRight className="h-4 w-4" />
      </a>
    </section>
  );
};

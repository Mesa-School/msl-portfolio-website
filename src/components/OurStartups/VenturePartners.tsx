/* eslint-disable @next/next/no-img-element -- partner logos are hosted on invest.mesaschool.co.in */
import { VENTURE_PARTNERS, type Partner } from '@/data/portfolioHighlights';

const PartnerTile = ({ partner, hidden = false }: { partner: Partner; hidden?: boolean }) => (
  <li
    aria-hidden={hidden || undefined}
    className={`grid h-[84px] shrink-0 place-items-center rounded-xl border border-white/10 bg-white/[0.05] px-6 py-3.5 transition-colors duration-300 hover:border-emerald-300/40 hover:bg-white/[0.08] ${
      partner.wide ? 'w-[250px]' : 'w-[200px]'
    }`}
  >
    <img
      src={partner.logo}
      alt={hidden ? '' : partner.name}
      loading="lazy"
      decoding="async"
      className="max-h-10 w-auto max-w-full object-contain opacity-90"
    />
  </li>
);

/** "Venture Building Partners" logo row, sliding the opposite way to the press row. */
export const VenturePartners = () => {
  if (VENTURE_PARTNERS.length === 0) return null;

  return (
    <section id="partners" aria-label="Venture building partners" className="mb-20 scroll-mt-28">
      <div className="mb-8 flex flex-col items-center gap-2 text-center">
        <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-white/45">Partners</span>
        <h2 className="text-[clamp(26px,3.4vw,40px)] font-semibold leading-tight tracking-[-0.03em] text-white">
          Venture building <span className="font-display font-normal italic text-white/70">partners</span>
        </h2>
        <p className="max-w-lg text-sm text-white/50">
          The investors, accelerators and programmes that partner with Mesa to build ventures
          alongside its founders.
        </p>
      </div>

      <div
        className="-mx-4 overflow-x-auto py-2 scrollbar-hide motion-safe:overflow-hidden sm:-mx-8 lg:-mx-16"
        style={{
          maskImage: 'linear-gradient(to right, transparent, black 6%, black 94%, transparent)',
          WebkitMaskImage: 'linear-gradient(to right, transparent, black 6%, black 94%, transparent)',
        }}
      >
        <div className="press-marquee press-marquee-reverse flex w-max">
          {/* Two identical copies; the animation moves exactly one copy's width. */}
          {[0, 1].map((copy) => (
            <ul key={copy} className="flex shrink-0 gap-4 pr-4">
              {VENTURE_PARTNERS.map((partner) => (
                <PartnerTile key={`${copy}-${partner.name}`} partner={partner} hidden={copy === 1} />
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
};

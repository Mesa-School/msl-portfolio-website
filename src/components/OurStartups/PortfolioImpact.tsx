import Image from "next/image";

import {
  BACKED_BY,
  IMPACT_STATS,
  PORTFOLIO_WINS,
  TOTAL_FUNDING_RAISED,
} from "@/data/portfolioHighlights";
import { CountUp } from "./CountUp";

type BackerLogo = (typeof BACKED_BY)[number];

/**
 * Height of a backer logo as a share of --logo, chosen so every logo covers
 * about the same area: wide wordmarks get shorter, square marks taller (capped).
 */
const logoScale = (b: BackerLogo) =>
  Math.min(0.75, 1 / Math.sqrt(b.aspect ?? b.width / b.height)).toFixed(3);

/**
 * Snapshot of Mesa Startup Lab's overall track record, shown above the
 * portfolio grid. All numbers live in src/data/portfolioHighlights.ts.
 */
export const PortfolioImpact = () => {
  // Funding leads: it's the number investors care about most.
  const stats = [
    ...(TOTAL_FUNDING_RAISED ? [TOTAL_FUNDING_RAISED] : []),
    ...IMPACT_STATS,
  ];
  if (stats.length === 0 && BACKED_BY.length === 0) return null;

  return (
    <section
      id="track-record"
      aria-label="Portfolio impact"
      className="mt-8 scroll-mt-28"
    >
      <div
        className="relative overflow-hidden rounded-3xl border border-emerald-400/20 shadow-[0_0_80px_-20px_rgba(16,185,129,0.35)]"
        style={{
          // Mesa green wash, stronger than the cards so this reads as the hero moment.
          background:
            "radial-gradient(70% 90% at 50% 0%, color-mix(in srgb, var(--color-msl-accent) 60%, transparent) 0%, color-mix(in srgb, var(--color-msl-accent) 12%, transparent) 55%, transparent 80%), #060a09",
        }}
      >
        {/* Bright hairline along the top edge */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-[15%] top-0 h-px bg-linear-to-r from-transparent via-emerald-300/80 to-transparent"
        />
        {/* Faint grid, like the hero */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-[0.05]"
          style={{
            backgroundImage:
              "linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)",
            backgroundSize: "48px 48px",
            maskImage:
              "radial-gradient(ellipse 70% 80% at 50% 0%, black 30%, transparent 80%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 70% 80% at 50% 0%, black 30%, transparent 80%)",
          }}
        />

        <div className="relative flex flex-col items-center gap-3 px-5 pt-10 text-center sm:pt-12">
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-300/25 bg-emerald-400/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.24em] text-emerald-200">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
            Track record
          </span>
          <h2 className="text-[clamp(26px,3.4vw,40px)] font-semibold leading-tight tracking-[-0.03em] text-white">
            Built at Mesa.{" "}
            <span className="font-display font-normal italic text-white/70">
              Backed by the best.
            </span>
          </h2>
        </div>
        {stats.length > 0 && (
          <dl className="relative grid grid-cols-2 lg:grid-cols-3">
            {stats.map((stat, i) => (
              // On phones the lead number takes the full first row, so an odd
              // number of stats never leaves an empty cell.
              <div
                key={stat.label}
                className={`flex flex-col items-center gap-2 px-4 py-8 text-center first:col-span-2 sm:py-11 lg:first:col-span-1 ${
                  i > 0
                    ? "border-t border-white/[0.07] lg:border-t-0 lg:border-l"
                    : ""
                } ${i === 2 ? "border-l lg:border-l" : ""}`}
              >
                <dt className="order-2 font-mono text-[10px] uppercase leading-relaxed tracking-[0.22em] text-white/45">
                  {stat.label}
                </dt>
                <dd
                  className="order-1 bg-linear-to-b from-emerald-200 via-emerald-400 to-emerald-600 bg-clip-text text-5xl font-semibold tracking-[-0.04em] text-transparent sm:text-6xl"
                  style={{
                    filter: "drop-shadow(0 0 24px rgba(16,185,129,0.35))",
                  }}
                >
                  <CountUp value={stat.value} />
                </dd>
              </div>
            ))}
          </dl>
        )}

        {BACKED_BY.length > 0 && (
          <div className="relative flex flex-col items-center gap-4 border-t border-white/[0.07] px-5 py-7 text-center">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-linear-to-r from-transparent to-white/25" />
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/45">
                Portfolio backed by
              </span>
              <span className="h-px w-8 bg-linear-to-l from-transparent to-white/25" />
            </div>
            {/* Two lines, like the partnership deck: the first four backers, then the rest.
                On phones each line wraps on its own. */}
            <div className="flex flex-col items-center gap-y-5 [--logo:56px] sm:[--logo:76px]">
              {[BACKED_BY.slice(0, 4), BACKED_BY.slice(4)]
                .filter((row) => row.length > 0)
                .map((row, r) => (
                  <ul
                    key={r}
                    className="flex flex-wrap items-center justify-center gap-x-10 gap-y-5 sm:gap-x-16"
                  >
                    {row.map((investor) => {
                      const k = logoScale(investor);
                      const showName = investor.mark && !investor.hideName;
                      return (
                        <li
                          key={investor.name}
                          className="flex items-center gap-2"
                        >
                          <Image
                            src={investor.logo}
                            alt={
                              showName
                                ? ""
                                : investor.suffix
                                  ? investor.name
                                      .replace(investor.suffix, "")
                                      .trim()
                                  : investor.name
                            }
                            width={investor.width}
                            height={investor.height}
                            style={{ height: `calc(var(--logo) * ${k})` }}
                            className={`w-auto object-contain opacity-90 ${investor.mark === "circle" ? "rounded-full" : ""} ${
                              investor.invert ? "mix-blend-screen invert" : ""
                            }`}
                          />
                          {showName && (
                            <span
                              className="whitespace-nowrap font-semibold tracking-[-0.02em] text-white/85"
                              style={{
                                fontSize: `calc(var(--logo) * ${k} * 0.55)`,
                              }}
                            >
                              {investor.name}
                            </span>
                          )}
                          {investor.suffix && (
                            <span
                              className="-ml-1 whitespace-nowrap font-semibold tracking-[-0.02em] text-[#3395FF]"
                              style={{
                                fontSize: `calc(var(--logo) * ${k} * 0.75)`,
                              }}
                            >
                              {investor.suffix}
                            </span>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                ))}
            </div>
          </div>
        )}

        {PORTFOLIO_WINS.length > 0 && (
          <div className="flex flex-col gap-3 border-t border-white/[0.08] bg-white/[0.02] px-5 py-4 sm:flex-row sm:items-center sm:px-7">
            <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.2em] text-white/40">
              Recent wins
            </span>
            <ul className="flex flex-wrap gap-2">
              {PORTFOLIO_WINS.map((win) => (
                <li
                  key={`${win.startup ?? "stealth"}-${win.milestone}`}
                  className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-white/75"
                >
                  {win.startup && (
                    <span className="font-medium text-white">
                      {win.startup} ·{" "}
                    </span>
                  )}
                  {win.milestone}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
};

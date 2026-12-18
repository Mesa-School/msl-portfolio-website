import Image from 'next/image';
import Link from 'next/link';
import { DemoDayVideo } from './DemoDayVideo';
import { ArrowRight, ArrowUpRight, Plus } from 'lucide-react';

import {
  ALUMNI_FAQ,
  ALUMNI_SPOTLIGHT,
  ALUMNI_STORIES,
  HOW_IT_WORKS,
  OPERATOR_EDGE,
  ALUMNI_PHOTOS,
  WHAT_YOU_GET,
  ALUMNI_APPLY_URL,
  DEMO_DAY,
} from '@/data/alumni';

/** Mesa green wash used on the hero-style panels, same as the portfolio page. */
const GREEN_WASH =
  'radial-gradient(70% 90% at 50% 0%, color-mix(in srgb, var(--color-msl-accent) 55%, transparent) 0%, color-mix(in srgb, var(--color-msl-accent) 10%, transparent) 55%, transparent 80%), #060a09';

const GRID = {
  backgroundImage:
    'linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)',
};

const Eyebrow = ({ children }: { children: React.ReactNode }) => (
  <span className="inline-flex items-center gap-2 rounded-full border border-emerald-300/25 bg-emerald-400/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.24em] text-emerald-200">
    <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
    {children}
  </span>
);

const SectionTitle = ({ lead, accent }: { lead: string; accent?: string }) => (
  <h2 className="max-w-3xl text-[clamp(28px,3.6vw,46px)] font-semibold leading-[1.05] tracking-[-0.035em] text-white">
    {lead} {accent && <span className="font-display font-normal italic text-white/65">{accent}</span>}
  </h2>
);

const PrimaryCTA = ({ children = 'Come back and build' }: { children?: React.ReactNode }) => (
  <a
    href={ALUMNI_APPLY_URL}
    target="_blank"
    rel="noopener noreferrer"
    className="group inline-flex items-center gap-2 rounded-full bg-emerald-400 px-6 py-3 text-sm font-semibold text-[#04140d] shadow-[0_0_32px_rgba(52,211,153,0.35)] transition hover:bg-emerald-300 hover:shadow-[0_0_44px_rgba(52,211,153,0.5)]"
  >
    {children}
    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
  </a>
);

/* ------------------------------------------------------------------ Hero */

export const AlumniHero = () => {
  return (
    <>
      {/* Full-screen photo of the corridor to the lit Mesa sign (the way back in), with the
          pitch bottom-left so the sign stays visible, like the hero on mesaschool.co. */}
      <section className="relative isolate flex min-h-[680px] flex-col items-start justify-end pb-14 pt-40 text-left sm:min-h-[min(100svh,960px)] sm:pb-20">
        <div aria-hidden className="pointer-events-none absolute left-1/2 top-0 -z-10 h-full w-screen -translate-x-1/2 overflow-hidden">
          {/* On wide screens the photo sits on the right, so the lit sign is clear of the headline. */}
          <div
            className="absolute inset-y-0 right-0 w-full lg:w-[72%]"
            style={{
              maskImage: 'linear-gradient(to right, transparent, black 30%)',
              WebkitMaskImage: 'linear-gradient(to right, transparent, black 30%)',
            }}
          >
            <Image
              src={ALUMNI_PHOTOS.hero.src}
              alt=""
              fill
              priority
              sizes="(min-width: 1024px) 72vw, 100vw"
              className="object-cover object-[50%_35%]"
            />
          </div>
          {/* Light overall dim, darker bottom-left behind the text, and a fade into the page. */}
          <div className="absolute inset-0 bg-[#060a0a]/25" />
          <div className="absolute inset-0 bg-[radial-gradient(85%_75%_at_0%_100%,rgba(6,10,10,0.92),rgba(6,10,10,0.55)_45%,transparent_75%)]" />
          <div className="absolute inset-0 bg-linear-to-b from-[#060a0a]/60 via-transparent via-40% to-[#060a0a]" />
        </div>

        <span className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-black/30 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.28em] text-white/75 backdrop-blur-md sm:text-[11px]">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-300/60" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-300" />
          </span>
          For Mesa alumni
        </span>

        <h1 className="mt-6 max-w-3xl text-[clamp(42px,6vw,84px)] font-semibold leading-[0.95] tracking-[-0.045em] text-white [text-shadow:0_2px_30px_rgba(0,0,0,0.5)]">
          You left to learn how it&apos;s built.{' '}
          <span className="font-display font-normal italic tracking-[-0.02em] text-emerald-200">
            Come back and build it.
          </span>
        </h1>

        <p className="mt-6 max-w-xl text-[clamp(15px,1.4vw,19px)] leading-relaxed text-white/75">
          Mesa Startup Lab backs Mesa alumni who are ready to leave their operator jobs and start
          something of their own, with a senior founder in your corner, capital, AI credits and 150+
          VCs on campus.
        </p>

        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <PrimaryCTA />
          <Link
            href="#story"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 bg-black/20 px-6 py-3 text-sm font-semibold text-white/85 backdrop-blur-md transition hover:border-white/40 hover:text-white"
          >
            Read an alum&apos;s story
          </Link>
        </div>
      </section>

    </>
  );
};

/* ------------------------------------------------------- Founder story */

export const AlumniSpotlight = () => (
  <section id="story" className="mt-24 scroll-mt-28">
    <div
      className="relative overflow-hidden rounded-3xl border border-emerald-400/20 shadow-[0_0_80px_-20px_rgba(16,185,129,0.35)]"
      style={{ background: GREEN_WASH }}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-[15%] top-0 h-px bg-linear-to-r from-transparent via-emerald-300/80 to-transparent"
      />
      <div className="relative grid gap-10 px-6 py-12 sm:px-12 sm:py-16 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
        <div className="flex flex-col items-start gap-5">
          <Eyebrow>Alumni story</Eyebrow>
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-white/45">{ALUMNI_SPOTLIGHT.label}</p>
          <h2 className="text-[clamp(30px,3.8vw,50px)] font-semibold leading-[1.02] tracking-[-0.035em] text-white">
            {ALUMNI_SPOTLIGHT.headline}
          </h2>
          <p className="max-w-xl text-base leading-relaxed text-white/60 sm:text-lg">{ALUMNI_SPOTLIGHT.summary}</p>
          <div className="flex items-center gap-3">
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/45">Led by</span>
            {/* Dark logo on a white JPG: inverted and screen-blended so only the mark shows. */}
            <Image
              src={ALUMNI_SPOTLIGHT.backer.logo}
              alt={ALUMNI_SPOTLIGHT.backer.name}
              width={ALUMNI_SPOTLIGHT.backer.width}
              height={ALUMNI_SPOTLIGHT.backer.height}
              className="h-12 w-auto object-contain mix-blend-screen invert"
            />
          </div>
          <p className="font-display text-xl italic text-emerald-200/90 sm:text-2xl">Your story could be next.</p>
        </div>

        <ol className="relative flex flex-col gap-0">
          {ALUMNI_SPOTLIGHT.steps.map((s, i) => {
            const last = i === ALUMNI_SPOTLIGHT.steps.length - 1;
            return (
              <li key={s.when} className="relative flex gap-5 pb-8 last:pb-0">
                {!last && (
                  <span aria-hidden className="absolute left-[11px] top-7 h-[calc(100%-1.25rem)] w-px bg-linear-to-b from-emerald-300/60 to-emerald-300/10" />
                )}
                <span
                  className={`relative mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border ${
                    last ? 'border-emerald-300 bg-emerald-400 shadow-[0_0_20px_rgba(52,211,153,0.6)]' : 'border-emerald-300/40 bg-[#07130e]'
                  }`}
                >
                  <span className={`h-2 w-2 rounded-full ${last ? 'bg-[#04140d]' : 'bg-emerald-300'}`} />
                </span>
                <div>
                  <p
                    className={`text-2xl font-semibold tracking-[-0.03em] sm:text-3xl ${
                      last ? 'bg-linear-to-b from-emerald-200 to-emerald-400 bg-clip-text text-transparent' : 'text-white'
                    }`}
                  >
                    {s.when}
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-white/55 sm:text-[15px]">{s.what}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  </section>
);

/* --------------------------------------------------- Operator advantage */

export const OperatorEdge = () => (
  <section className="mt-28">
    <div className="flex flex-col items-start gap-4">
      <Eyebrow>Why alumni</Eyebrow>
      <SectionTitle lead="Your operator years aren't a detour." accent="They're your edge." />
    </div>
    <div className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.08] sm:grid-cols-2">
      {OPERATOR_EDGE.map((item, i) => (
        <div key={item.title} className="flex flex-col gap-3 bg-[#070b0a] p-7 sm:p-9">
          <span className="font-mono text-[11px] tracking-[0.2em] text-emerald-300/80">0{i + 1}</span>
          <h3 className="text-xl font-semibold tracking-[-0.02em] text-white sm:text-2xl">{item.title}</h3>
          <p className="text-[15px] leading-relaxed text-white/55">{item.body}</p>
        </div>
      ))}
    </div>
  </section>
);

/* ------------------------------------------------------ More stories */

export const MoreStories = () => (
  <section className="mt-28">
    <div className="flex flex-col items-start gap-4">
      <Eyebrow>Other outcomes</Eyebrow>
      <SectionTitle lead="A glimpse of our" accent="other outcomes." />
    </div>
    <ul className="mt-10 grid gap-4 md:grid-cols-2">
      {ALUMNI_STORIES.map((story) => (
        <li
          key={story.name}
          className="group relative overflow-hidden rounded-3xl border border-emerald-400/15 p-8 transition-colors duration-300 hover:border-emerald-300/40 sm:p-10"
          style={{ background: GREEN_WASH }}
        >
          <p
            className="bg-linear-to-b from-emerald-200 via-emerald-400 to-emerald-600 bg-clip-text text-6xl font-semibold tracking-[-0.045em] text-transparent sm:text-7xl"
            style={{ filter: 'drop-shadow(0 0 24px rgba(16,185,129,0.35))' }}
          >
            {story.raised}
          </p>
          <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.22em] text-white/45">Raised</p>
          <h3 className="mt-8 text-2xl font-semibold tracking-[-0.02em] text-white">{story.name}</h3>
          <div className="mt-4 flex items-center gap-3">
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/45">{story.backer.verb}</span>
            <Image
              src={story.backer.logo}
              alt={story.backer.name}
              width={story.backer.width}
              height={story.backer.height}
              // Equal visual weight: wide wordmarks get less height than squarer ones.
              style={{ height: Math.round(64 / Math.sqrt(story.backer.width / story.backer.height)) }}
              className="w-auto object-contain"
            />
          </div>
          <p className="mt-3 max-w-md text-[15px] leading-relaxed text-white/60">{story.line}</p>
        </li>
      ))}
    </ul>
  </section>
);

/* -------------------------------------------------------- What you get */

export const WhatYouGet = () => (
  <section className="mt-28">
    <div className="flex flex-col items-start gap-4">
      <Eyebrow>What you get</Eyebrow>
      <SectionTitle lead="Everything you'd want on day one." accent="Already in place." />
    </div>
    <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {WHAT_YOU_GET.map((item) => (
        <li
          key={item.title}
          className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.02] p-7 transition-colors duration-300 hover:border-emerald-300/40"
        >
          <div
            aria-hidden
            className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-40"
            style={{ background: 'var(--color-msl-accent)' }}
          />
          <h3 className="relative text-lg font-semibold tracking-[-0.02em] text-white">{item.title}</h3>
          <p className="relative mb-6 mt-2 text-[15px] leading-relaxed text-white/55">{item.body}</p>
          {item.logos && (
            <ul className="relative mt-auto flex flex-wrap items-center justify-between gap-x-3 gap-y-3 border-t border-white/[0.06] pt-5">
              {item.logos.map((logo) => (
                <li key={logo.name} className="flex items-center gap-1.5 opacity-80 transition-opacity group-hover:opacity-100">
                  <Image
                    src={logo.src}
                    alt={logo.mark ? '' : logo.name}
                    width={logo.width}
                    height={logo.height}
                    // Marks are square icons; wordmarks get less height the wider they are.
                    style={{ height: logo.mark ? 14 : Math.round(52 / Math.sqrt(logo.width / logo.height)) }}
                    className="w-auto object-contain"
                  />
                  {logo.mark && <span className="whitespace-nowrap text-[12px] font-medium text-white/70">{logo.name}</span>}
                </li>
              ))}
            </ul>
          )}
        </li>
      ))}
    </ul>
  </section>
);

/* -------------------------------------------------------- How it works */

export const HowItWorks = () => (
  <section className="mt-28">
    <div className="flex flex-col items-start gap-4">
      <Eyebrow>How it works</Eyebrow>
      <SectionTitle lead="From your desk job" accent="to Demo Day." />
    </div>
    <ol className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.08] md:grid-cols-4">
      {HOW_IT_WORKS.map((s) => (
        <li key={s.step} className="flex flex-col gap-3 bg-[#070b0a] p-7">
          <span className="bg-linear-to-b from-emerald-200 to-emerald-500 bg-clip-text text-4xl font-semibold tracking-[-0.04em] text-transparent">
            {s.step}
          </span>
          <h3 className="text-lg font-semibold tracking-[-0.02em] text-white">{s.title}</h3>
          <p className="text-[15px] leading-relaxed text-white/55">{s.body}</p>
          {s.href && (
            <a
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-auto inline-flex items-center gap-1.5 pt-2 text-sm font-semibold text-emerald-300 transition hover:text-emerald-200"
            >
              Open the form
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          )}
        </li>
      ))}
    </ol>
  </section>
);

/* ------------------------------------------------------------ Demo Day */

export const DemoDay = () => (
  <section className="mt-28">
    <div className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
      <div className="flex flex-col items-start gap-5">
        <Eyebrow>Demo Day</Eyebrow>
        <SectionTitle lead="Mesa" accent="Demo Day." />
        <p className="max-w-xl text-base leading-relaxed text-white/60 sm:text-lg">
          Demo Days are hosted by Mesa Startup Lab: founders building their own ventures pitch to VCs
          from across the country. Every founder walks away with direct 1:1 feedback from seasoned
          investors, and the strongest pitches open doors to follow-up meetings and real investment.
        </p>
        <dl className="flex flex-wrap gap-3">
          {DEMO_DAY.stats.map((stat) => (
            <div key={stat.label} className="rounded-2xl border border-emerald-400/20 bg-emerald-400/[0.06] px-5 py-3.5">
              <dt className="sr-only">{stat.label}</dt>
              <dd className="text-2xl font-semibold tracking-[-0.03em] text-emerald-300">{stat.value}</dd>
              <dd className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/55">{stat.label}</dd>
            </div>
          ))}
        </dl>
      </div>
      <DemoDayVideo videoId={DEMO_DAY.videoId} cover={DEMO_DAY.cover} title={DEMO_DAY.title} />
    </div>

    <p className="mt-14 font-mono text-[11px] uppercase tracking-[0.24em] text-white/45">Visiting VC partners</p>
    <ul className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-6">
      {DEMO_DAY.vcs.map((vc) => (
        <li key={vc.name}>
          {/* Each logo file is already a rounded cream tile. */}
          <Image src={vc.logo} alt={vc.name} width={570} height={257} sizes="(min-width: 1024px) 180px, 45vw" className="h-auto w-full" />
        </li>
      ))}
    </ul>
  </section>
);

/* ----------------------------------------------------------------- FAQ */

export const AlumniFAQ = () => (
  <section className="mt-28">
    <div className="flex flex-col items-start gap-4">
      <Eyebrow>Questions</Eyebrow>
      <SectionTitle lead="Leaving a job is a big call." accent="Here's what people ask." />
    </div>
    <div className="mt-10 divide-y divide-white/[0.08] border-y border-white/[0.08]">
      {ALUMNI_FAQ.map((item) => (
        <details key={item.q} className="group py-5">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg font-medium text-white [&::-webkit-details-marker]:hidden">
            {item.q}
            <Plus className="h-5 w-5 shrink-0 text-emerald-300 transition-transform duration-300 group-open:rotate-45" />
          </summary>
          <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-white/55">{item.a}</p>
        </details>
      ))}
    </div>
  </section>
);

/* --------------------------------------------------------- Final CTA */

export const AlumniCTA = () => (
  <section id="apply" className="relative my-28 scroll-mt-28 overflow-hidden rounded-3xl border border-emerald-400/20 px-6 py-16 text-center sm:px-12 sm:py-20" style={{ background: GREEN_WASH }}>
    <div aria-hidden className="pointer-events-none absolute inset-0">
      <Image src={ALUMNI_PHOTOS.corridor.src} alt="" fill sizes="1152px" className="object-cover opacity-25" />
      <div className="absolute inset-0 bg-[radial-gradient(70%_80%_at_50%_45%,rgba(6,10,9,0.55),#060a09)]" />
    </div>
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 opacity-[0.05]"
      style={{
        ...GRID,
        backgroundSize: '48px 48px',
        maskImage: 'radial-gradient(ellipse 70% 80% at 50% 0%, black 30%, transparent 80%)',
        WebkitMaskImage: 'radial-gradient(ellipse 70% 80% at 50% 0%, black 30%, transparent 80%)',
      }}
    />
    <p className="relative font-mono text-[10px] uppercase tracking-[0.28em] text-emerald-200/80">The door is open</p>
    <h2 className="relative mx-auto mt-4 max-w-3xl text-[clamp(32px,4.6vw,60px)] font-semibold leading-[1.02] tracking-[-0.04em] text-white">
      Your seat at Mesa is still here.{' '}
      <span className="font-display font-normal italic text-white/70">Come back and build.</span>
    </h2>
    <p className="relative mx-auto mt-5 max-w-xl text-base leading-relaxed text-white/60">
      Tell us what you do today and what you want to build. A founder from the MSL team will get back to
      you.
    </p>
    <div className="relative mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
      <PrimaryCTA>Write to the MSL team</PrimaryCTA>
      <Link
        href="/portfolio"
        className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-white/80 transition hover:border-white/30 hover:text-white"
      >
        See what alumni are building
        <ArrowUpRight className="h-4 w-4" />
      </Link>
    </div>
  </section>
);

/* ------------------------------------------------------ Photo band */

/** A full-width moment from campus, between "What you get" and the track record. */
export const CampusMoment = () => (
  <figure className="relative mt-28 overflow-hidden rounded-3xl border border-white/10">
    <div className="relative aspect-[16/9] w-full sm:aspect-[21/9]">
      <Image
        src={ALUMNI_PHOTOS.stage.src}
        alt={ALUMNI_PHOTOS.stage.alt}
        fill
        sizes="(min-width: 1152px) 1152px, 100vw"
        className="object-cover"
      />
      <div aria-hidden className="absolute inset-0 bg-linear-to-t from-[#060a09] via-[#060a09]/20 to-transparent" />
    </div>
    <figcaption className="absolute inset-x-0 bottom-0 flex flex-col gap-2 p-6 sm:p-10">
      <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-emerald-200/80">On campus</span>
      <p className="max-w-2xl text-xl font-semibold leading-snug tracking-[-0.02em] text-white sm:text-3xl">
        Founders, operators and investors, in the room with you.{' '}
        <span className="font-display font-normal italic text-white/70">Not on a waitlist.</span>
      </p>
    </figcaption>
  </figure>
);

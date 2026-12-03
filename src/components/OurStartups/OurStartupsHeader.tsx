'use client';
import { useMemo } from 'react';
import { motion, Variants } from 'framer-motion';
import { fontVariables } from '@/components/portfoliodetailed-revamp/fonts';

type OurStartupsHeaderProps = {
  eyebrow?: string;
  titleLead?: string;
  titleAccent?: string;
  subtitle?: string;
};

/** Portfolio hero: badge, title and subtitle. Filters live in PortfolioFilters. */
export const OurStartupsHeader = ({
  eyebrow = 'Startup Portfolio',
  titleLead = 'Mesa Startup',
  titleAccent = 'Lab',
  subtitle = 'Where India’s best founders build conviction.',
}: OurStartupsHeaderProps = {}) => {
  const containerVariants = useMemo<Variants>(
    () => ({
      hidden: { opacity: 0 },
      visible: {
        opacity: 1,
        transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] },
      },
    }),
    [],
  );

  const staggeredFadeVariants = useMemo<Variants>(
    () => ({
      hidden: { opacity: 0, y: -24 },
      visible: (custom: number = 0) => ({
        opacity: 1,
        y: 0,
        transition: {
          duration: 0.7,
          ease: [0.16, 1, 0.3, 1],
          delay: custom * 0.15,
        },
      }),
    }),
    [],
  );

  return (
    <motion.section
      className={`${fontVariables} relative isolate pt-28 sm:pt-32 pb-2 flex flex-col items-center font-body`}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.4 }}
      variants={containerVariants}
    >
      {/* Accent glow + faint grid behind the hero */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[560px] overflow-hidden">
        <div
          className="absolute left-1/2 top-10 h-[420px] w-[820px] -translate-x-1/2 rounded-full opacity-40 blur-[120px]"
          style={{ background: 'var(--color-msl-accent)' }}
        />
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              'linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)',
            backgroundSize: '64px 64px',
            maskImage: 'radial-gradient(ellipse 60% 70% at 50% 30%, black 20%, transparent 75%)',
            WebkitMaskImage: 'radial-gradient(ellipse 60% 70% at 50% 30%, black 20%, transparent 75%)',
          }}
        />
      </div>

      <div className="relative w-full flex flex-col items-center text-center">
        <motion.div variants={staggeredFadeVariants} custom={0}>
          <span className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.28em] text-white/60 backdrop-blur-md">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-300/60" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-300" />
            </span>
            {eyebrow}
          </span>
        </motion.div>

        <motion.h1
          className="mt-5 leading-[0.92] tracking-[-0.045em] text-[clamp(44px,7vw,88px)] text-white"
          variants={staggeredFadeVariants}
          custom={0.5}
        >
          <span className="font-body font-semibold">{titleLead}</span>{' '}
          <span className="font-display font-normal italic tracking-[-0.02em] text-white/75">
            {titleAccent}
          </span>
        </motion.h1>

        <motion.p
          className="mt-4 max-w-xl text-[clamp(15px,1.4vw,19px)] leading-relaxed text-white/55"
          variants={staggeredFadeVariants}
          custom={0.8}
        >
          {subtitle}
        </motion.p>
      </div>
    </motion.section>
  );
};

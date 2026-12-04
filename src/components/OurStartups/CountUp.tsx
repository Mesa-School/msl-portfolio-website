'use client';

import { useEffect, useRef, useState } from 'react';
import { animate, useInView, useReducedMotion } from 'framer-motion';

/** Splits "₹36Cr" into ["₹", 36, "Cr"] and "50+" into ["", 50, "+"]. */
function parse(value: string) {
  const match = value.match(/^(\D*)([\d.]+)(.*)$/);
  if (!match) return null;
  const decimals = match[2].includes('.') ? match[2].split('.')[1].length : 0;
  return { prefix: match[1], target: Number(match[2]), suffix: match[3], decimals };
}

/**
 * Counts a stat up from zero the first time it scrolls into view.
 * Anything that isn't a number (or a visitor who prefers reduced motion)
 * simply shows the final value.
 */
export const CountUp = ({ value, duration = 1.6 }: { value: string; duration?: number }) => {
  const parts = parse(value);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduceMotion = useReducedMotion();
  const [current, setCurrent] = useState<number | null>(null);

  useEffect(() => {
    if (!parts || reduceMotion || !inView) return;
    const controls = animate(0, parts.target, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: setCurrent,
    });
    return () => controls.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, reduceMotion]);

  if (!parts) return <span ref={ref}>{value}</span>;

  // The text is always the real value until counting starts (so crawlers and
  // reduced-motion visitors get it right); it's just held invisible until then
  // so visitors don't see "36" flash before it counts up from zero. Same
  // fade-in approach the hero already uses.
  const shown = current === null ? parts.target : current;
  const waiting = current === null && !reduceMotion;
  return (
    <span
      ref={ref}
      className="tabular-nums transition-opacity duration-300"
      style={{ opacity: waiting ? 0 : 1 }}
    >
      {parts.prefix}
      {shown.toFixed(parts.decimals)}
      {parts.suffix}
    </span>
  );
};

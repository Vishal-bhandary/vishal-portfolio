import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/* Page gutter. Every section uses this so the left edge never drifts. */
export function Shell({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto w-full max-w-shell px-5 sm:px-8 lg:px-12 ${className}`}>
      {children}
    </div>
  );
}

/* Scroll reveal. Collapses to a plain fade when the visitor has asked
   for reduced motion. */
export function Reveal({
  children,
  delay = 0,
  y = 22,
  className = '',
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  const still = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: still ? 0 : y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-70px' }}
      transition={{ duration: 0.62, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

/* Section headings carry an index and a hairline, because the page is
   read in order. The tone switch flips the accent to the writing voice. */
export function SectionHead({
  index,
  eyebrow,
  title,
  lede,
  tone = 'iris',
}: {
  index: string;
  eyebrow: string;
  title: ReactNode;
  lede?: string;
  tone?: 'iris' | 'amber';
}) {
  const accent = tone === 'amber' ? 'text-amber' : 'text-iris';
  return (
    <Reveal className="mb-12 sm:mb-16">
      <div className="flex items-baseline gap-3">
        <span className={`mono text-2xs font-semibold ${accent}`}>{index}</span>
        <span className="eyebrow">{eyebrow}</span>
        <span className="h-px flex-1 bg-hairline/[var(--hairline-alpha)]" />
      </div>
      <h2 className="mt-5 max-w-3xl text-[clamp(2rem,4.6vw,3.25rem)]">{title}</h2>
      {lede && (
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-soft sm:text-lg">
          {lede}
        </p>
      )}
    </Reveal>
  );
}

export function Pill({
  children,
  tone = 'neutral',
}: {
  children: ReactNode;
  tone?: 'neutral' | 'iris' | 'amber' | 'teal';
}) {
  const tones = {
    neutral: 'border-hairline/[var(--hairline-alpha)] text-ink-soft',
    iris: 'border-iris/25 bg-iris/[0.07] text-iris',
    amber: 'border-amber/30 bg-amber/[0.08] text-amber',
    teal: 'border-teal/30 bg-teal/[0.08] text-teal',
  }[tone];

  return (
    <span
      className={`mono inline-flex items-center rounded-full border px-2.5 py-1 text-2xs font-medium ${tones}`}
    >
      {children}
    </span>
  );
}

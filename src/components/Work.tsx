import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Github, Lock } from 'lucide-react';
import { capabilities, projects, tracks, profile, type Track } from '../data/profile';
import { Shell, Reveal, SectionHead, Pill } from './ui';

type Filter = 'All' | Track;
const FILTERS: Filter[] = ['All', ...tracks];

const trackTone: Record<Track, 'iris' | 'teal' | 'amber' | 'neutral'> = {
  Data: 'iris',
  'AI & Vision': 'teal',
  Automation: 'iris',
  Product: 'amber',
};

export default function Work() {
  const [filter, setFilter] = useState<Filter>('All');
  const still = useReducedMotion();

  const shown = filter === 'All' ? projects : projects.filter((p) => p.track === filter);

  return (
    <section id="work" className="scroll-mt-28 py-24 sm:py-32">
      <Shell>
        <SectionHead
          index="02"
          eyebrow="Work"
          title="Four things I get asked for."
          lede="The capabilities first, then the projects that back each one up."
        />

        {/* ------------------------- capabilities ------------------------- */}
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {capabilities.map(({ icon: Icon, title, body, tools }, i) => (
            <Reveal key={title} delay={i * 0.07}>
              <article className="glass glass-edge group flex h-full flex-col rounded-3xl p-6 transition-shadow duration-500 hover:shadow-lift">
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-iris/15 to-teal/15 text-iris transition-transform duration-500 group-hover:-translate-y-0.5">
                  <Icon size={19} />
                </span>
                <h3 className="mt-5 text-xl">{title}</h3>
                <p className="mt-3 flex-1 text-[0.9rem] leading-relaxed text-ink-soft">
                  {body}
                </p>
                <ul className="mt-5 flex flex-wrap gap-1.5">
                  {tools.map((t) => (
                    <li key={t}>
                      <Pill>{t}</Pill>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>

        {/* --------------------------- projects --------------------------- */}
        <Reveal className="mb-8 mt-24 flex flex-wrap items-end justify-between gap-6">
          <div>
            <div className="flex items-baseline gap-3">
              <span className="mono text-2xs font-semibold text-iris">02.1</span>
              <span className="eyebrow">Selected projects</span>
            </div>
            <h3 className="mt-4 text-[clamp(1.6rem,3vw,2.25rem)]">
              Things that had to run for someone else.
            </h3>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by track"
            className="glass glass-edge flex flex-wrap gap-1 rounded-full p-1"
          >
            {FILTERS.map((f) => (
              <button
                key={f}
                role="tab"
                aria-selected={filter === f}
                onClick={() => setFilter(f)}
                className={`relative rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  filter === f ? 'text-ground' : 'text-ink-soft hover:text-ink'
                }`}
              >
                {filter === f && (
                  <motion.span
                    layoutId="track-pill"
                    className="absolute inset-0 rounded-full bg-ink"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="relative">{f}</span>
              </button>
            ))}
          </div>
        </Reveal>

        <motion.div layout className="grid gap-4 lg:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {shown.map((p) => (
              <motion.article
                key={p.title}
                layout
                initial={{ opacity: 0, scale: still ? 1 : 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: still ? 1 : 0.97 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="glass glass-edge group relative flex flex-col rounded-3xl p-6 transition-shadow duration-500 hover:shadow-lift sm:p-7"
              >
                <div className="flex items-center justify-between gap-4">
                  <Pill tone={trackTone[p.track]}>{p.track}</Pill>
                  <span className="mono text-2xs text-ink-faint">{p.period}</span>
                </div>

                <h4 className="mt-5 text-2xl leading-tight">
                  {(p.live ?? p.repo) ? (
                    <a
                      href={p.live ?? p.repo}
                      target="_blank"
                      rel="noreferrer"
                      className="link-underline"
                    >
                      {p.title}
                      {/* whole card is the target */}
                      <span className="absolute inset-0" aria-hidden />
                    </a>
                  ) : (
                    p.title
                  )}
                </h4>

                <p className="mt-3 text-[0.925rem] leading-relaxed text-ink-soft">
                  {p.summary}
                </p>

                <ul className="mt-5 space-y-2">
                  {p.highlights.map((h) => (
                    <li
                      key={h}
                      className="flex gap-3 text-[0.875rem] leading-relaxed text-ink-soft"
                    >
                      <span className="mt-[0.6em] h-px w-3 shrink-0 bg-iris/60" />
                      {h}
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-1 flex-wrap items-end gap-1.5 pt-1">
                  {p.tech.map((t) => (
                    <Pill key={t}>{t}</Pill>
                  ))}
                </div>

                {(p.live || p.repo) && (
                  <div className="mono mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-hairline/[var(--hairline-alpha)] pt-4 text-2xs uppercase tracking-widest">
                    {p.live && (
                      <span className="inline-flex items-center gap-1.5 text-ink-faint transition-colors group-hover:text-iris">
                        <ExternalLink size={12} />
                        Open it
                        <ArrowUpRight
                          size={12}
                          className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        />
                      </span>
                    )}
                    {p.repo &&
                      (p.live ? (
                        /* The card-wide overlay points at the live build, so the
                           repo needs its own stacking context to stay clickable. */
                        <a
                          href={p.repo}
                          target="_blank"
                          rel="noreferrer"
                          className="relative z-10 inline-flex items-center gap-1.5 text-ink-faint transition-colors hover:text-iris"
                        >
                          <Github size={12} />
                          Read the code
                        </a>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 text-ink-faint transition-colors group-hover:text-iris">
                          <Github size={12} />
                          Read the code
                          <ArrowUpRight
                            size={12}
                            className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          />
                        </span>
                      ))}
                  </div>
                )}

                {p.privateWork && (
                  <span className="mono mt-6 inline-flex items-center gap-1.5 border-t border-hairline/[var(--hairline-alpha)] pt-4 text-2xs uppercase tracking-widest text-ink-faint">
                    <Lock size={12} />
                    Client work, repository private
                  </span>
                )}
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        <Reveal className="mt-8">
          <a
            href={profile.links.github}
            target="_blank"
            rel="noreferrer"
            className="glass glass-edge group flex items-center justify-between gap-6 rounded-3xl px-6 py-5 transition-shadow duration-500 hover:shadow-lift sm:px-8"
          >
            <div>
              <p className="mono text-2xs uppercase tracking-widest text-ink-faint">
                Everything else
              </p>
              <p className="mt-1.5 text-base font-medium text-ink sm:text-lg">
                Seventeen repositories on GitHub: warehouses, notebooks, and a few
                experiments.
              </p>
            </div>
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-ink text-ground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
              <ArrowUpRight size={17} />
            </span>
          </a>
        </Reveal>
      </Shell>
    </section>
  );
}

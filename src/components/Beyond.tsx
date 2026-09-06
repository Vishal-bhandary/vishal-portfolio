import { ArrowUpRight, NotebookPen } from 'lucide-react';
import { creative, featuredWriting, profile } from '../data/profile';
import { Shell, Reveal, SectionHead } from './ui';

export default function Beyond() {
  const hasPoem = Boolean(featuredWriting.title && featuredWriting.lines.length);
  const hasNotion = Boolean(profile.links.notion);

  return (
    <section id="beyond" className="relative scroll-mt-28 py-24 sm:py-32">
      {/* the ground warms up here, because the page has changed subject */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            'radial-gradient(70% 55% at 50% 30%, rgb(var(--amber) / 0.1), transparent 70%)',
        }}
      />

      <Shell>
        <SectionHead
          index="05"
          eyebrow="Beyond the code"
          title="The other half is language."
          tone="amber"
        />

        <Reveal>
          <blockquote className="mb-14 max-w-3xl border-l-2 border-amber/40 pl-6 sm:pl-8">
            <p className="voice-written text-[clamp(1.3rem,3vw,2rem)] leading-[1.35]">
              A schema and a stanza fail the same way: one word doing two jobs.
            </p>
            <cite className="mono mt-4 block text-2xs uppercase not-italic tracking-widest text-ink-faint">
              Why I keep both
            </cite>
          </blockquote>
        </Reveal>

        <div className="grid gap-4 sm:grid-cols-2">
          {creative.map(({ icon: Icon, title, body, items }, i) => (
            <Reveal key={title} delay={i * 0.07}>
              <article className="glass glass-edge flex h-full flex-col rounded-4xl p-7 transition-shadow duration-500 hover:shadow-lift sm:p-8">
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-amber/12 text-amber">
                  <Icon size={19} />
                </span>
                <h3 className="mt-5 text-2xl">{title}</h3>
                <p className="mt-3 text-[0.95rem] leading-relaxed text-ink-soft">{body}</p>

                {items.length > 0 && (
                  <ul className="mt-6 space-y-2.5 border-t border-hairline/[var(--hairline-alpha)] pt-5">
                    {items.map((item) => (
                      <li
                        key={item}
                        className="flex gap-3 text-[0.875rem] leading-relaxed text-ink-soft"
                      >
                        <span className="mt-[0.62em] h-px w-3 shrink-0 bg-amber/60" />
                        {item}
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            </Reveal>
          ))}
        </div>

        {/* A poem, set the way a poem should be set. Renders once
            featuredWriting is filled in. */}
        {hasPoem && (
          <Reveal className="mt-4">
            <figure className="glass-strong glass-edge rounded-4xl px-7 py-12 text-center sm:px-16 sm:py-16">
              <p className="mono text-2xs uppercase tracking-widest text-amber">
                {featuredWriting.title}
              </p>
              <blockquote className="mt-8">
                {featuredWriting.lines.map((line, i) => (
                  <p
                    key={`${line}-${i}`}
                    className="display text-[clamp(1.15rem,2.4vw,1.6rem)] leading-[1.7] text-ink"
                  >
                    {line || ' '}
                  </p>
                ))}
              </blockquote>
              {featuredWriting.note && (
                <figcaption className="mt-8 text-sm text-ink-faint">
                  {featuredWriting.note}
                </figcaption>
              )}
            </figure>
          </Reveal>
        )}

        <Reveal className="mt-4">
          <a
            href={hasNotion ? profile.links.notion : `mailto:${profile.email}?subject=Your writing`}
            {...(hasNotion ? { target: '_blank', rel: 'noreferrer' } : {})}
            className="glass glass-edge group flex items-center justify-between gap-6 rounded-4xl px-7 py-6 transition-shadow duration-500 hover:shadow-lift sm:px-8"
          >
            <div className="flex items-center gap-4">
              <span className="hidden h-11 w-11 shrink-0 place-items-center rounded-2xl bg-amber/12 text-amber sm:grid">
                <NotebookPen size={18} />
              </span>
              <div>
                <p className="mono text-2xs uppercase tracking-widest text-ink-faint">
                  {hasNotion ? 'The archive' : 'Reading samples'}
                </p>
                <p className="mt-1.5 text-base font-medium text-ink sm:text-lg">
                  {hasNotion
                    ? 'Poems, essays and works in progress, kept in Notion.'
                    : 'Ask me for poems, essays or writing samples.'}
                </p>
              </div>
            </div>
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-amber text-white transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
              <ArrowUpRight size={17} />
            </span>
          </a>
        </Reveal>
      </Shell>
    </section>
  );
}

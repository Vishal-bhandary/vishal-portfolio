import { Briefcase, GraduationCap, Trophy, BadgeCheck, ArrowUpRight } from 'lucide-react';
import { journey, awards, certifications, certificationsNote, profile } from '../data/profile';
import { Shell, Reveal, SectionHead } from './ui';

export default function Journey() {
  return (
    <section id="journey" className="scroll-mt-28 py-24 sm:py-32">
      <Shell>
        <SectionHead
          index="04"
          eyebrow="Journey"
          title="Where the practice came from."
          lede="Work and study, most recent first. They overlapped more than they took turns."
        />

        {/* ---------------------------- timeline ---------------------------- */}
        <ol className="relative">
          {/* the spine */}
          <span
            aria-hidden
            className="absolute bottom-6 left-[19px] top-3 w-px bg-gradient-to-b from-iris/50 via-hairline/[var(--hairline-alpha)] to-transparent sm:left-[23px]"
          />

          {journey.map((m, i) => {
            const Icon = m.kind === 'work' ? Briefcase : GraduationCap;
            return (
              <Reveal key={`${m.title}-${m.org}`} delay={i * 0.06}>
                <li className="relative flex gap-5 pb-10 last:pb-0 sm:gap-7">
                  <span
                    className={`relative z-10 mt-1 grid h-10 w-10 shrink-0 place-items-center rounded-full sm:h-12 sm:w-12 ${
                      m.kind === 'work'
                        ? 'bg-iris/12 text-iris'
                        : 'bg-teal/12 text-teal'
                    } ring-8 ring-ground`}
                  >
                    <Icon size={17} />
                  </span>

                  <div className="glass glass-edge min-w-0 flex-1 rounded-3xl p-6 transition-shadow duration-500 hover:shadow-lift sm:p-7">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                      <h3 className="text-xl leading-snug sm:text-[1.4rem]">{m.title}</h3>
                      <span className="mono text-2xs uppercase tracking-widest text-ink-faint">
                        {m.period}
                      </span>
                    </div>

                    <p className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-medium text-iris">
                      {m.org}
                      {m.meta && (
                        <span className="mono rounded-full border border-hairline/[var(--hairline-alpha)] px-2 py-0.5 text-2xs text-ink-faint">
                          {m.meta}
                        </span>
                      )}
                    </p>

                    <p className="mt-3.5 text-[0.925rem] leading-relaxed text-ink-soft">
                      {m.detail}
                    </p>
                  </div>
                </li>
              </Reveal>
            );
          })}
        </ol>

        {/* --------------------------- recognition -------------------------- */}
        <div className="mt-20 grid gap-4 lg:grid-cols-2">
          <Reveal>
            <div className="glass glass-edge h-full rounded-4xl p-7 sm:p-8">
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-2xl bg-amber/12 text-amber">
                  <Trophy size={17} />
                </span>
                <h3 className="text-xl">Awards & leadership</h3>
              </div>
              <ul className="mt-6 space-y-3.5">
                {awards.map((a) => (
                  <li
                    key={a}
                    className="flex gap-3 text-[0.9rem] leading-relaxed text-ink-soft"
                  >
                    <span className="mt-[0.62em] h-px w-3 shrink-0 bg-amber/60" />
                    {a}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="glass glass-edge h-full rounded-4xl p-7 sm:p-8">
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-2xl bg-teal/12 text-teal">
                  <BadgeCheck size={17} />
                </span>
                <h3 className="text-xl">Certifications</h3>
              </div>
              <ul className="mt-6 space-y-3.5">
                {certifications.map((c) => (
                  <li
                    key={c}
                    className="flex gap-3 text-[0.9rem] leading-relaxed text-ink-soft"
                  >
                    <span className="mt-[0.62em] h-px w-3 shrink-0 bg-teal/60" />
                    {c}
                  </li>
                ))}
              </ul>

              <a
                href={`${profile.links.linkedin}details/certifications/`}
                target="_blank"
                rel="noreferrer"
                className="mono mt-6 flex items-center gap-1.5 border-t border-hairline/[var(--hairline-alpha)] pt-4 text-2xs uppercase tracking-widest text-ink-faint transition-colors hover:text-teal"
              >
                {certificationsNote}
                <ArrowUpRight size={12} />
              </a>
            </div>
          </Reveal>
        </div>
      </Shell>
    </section>
  );
}

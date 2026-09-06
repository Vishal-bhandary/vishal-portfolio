import { stack } from '../data/profile';
import { Shell, Reveal, SectionHead } from './ui';

export default function Stack() {
  return (
    <section id="stack" className="scroll-mt-28 py-24 sm:py-32">
      <Shell>
        <SectionHead
          index="03"
          eyebrow="Stack"
          title="What I reach for."
          lede="Grouped by the job it does, not by how impressive the list looks."
        />

        <div className="glass glass-edge overflow-hidden rounded-4xl">
          <dl className="divide-y divide-hairline/[var(--hairline-alpha)]">
            {stack.map((group, i) => (
              <Reveal key={group.group} delay={i * 0.06}>
                <div className="grid gap-4 px-6 py-7 sm:grid-cols-12 sm:gap-8 sm:px-8">
                  <dt className="mono text-2xs uppercase tracking-widest text-ink-faint sm:col-span-3 sm:pt-1.5">
                    {group.group}
                  </dt>
                  <dd className="flex flex-wrap gap-2 sm:col-span-9">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-xl border border-hairline/[var(--hairline-alpha)] bg-surface/40 px-3 py-1.5 text-[0.85rem] font-medium text-ink transition-colors hover:border-iris/40 hover:text-iris"
                      >
                        {item}
                      </span>
                    ))}
                  </dd>
                </div>
              </Reveal>
            ))}
          </dl>
        </div>
      </Shell>
    </section>
  );
}

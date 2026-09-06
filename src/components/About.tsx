import { MapPin, Compass, GraduationCap, Languages } from 'lucide-react';
import { profile, languages } from '../data/profile';
import { Shell, Reveal, SectionHead } from './ui';

const glance = [
  { icon: MapPin, label: 'Based in', value: profile.location },
  { icon: Compass, label: 'Focus', value: 'Automation · Data engineering · Analysis' },
  { icon: GraduationCap, label: 'Studied', value: 'BE, AI & Machine Learning, VTU' },
  { icon: Languages, label: 'Speaks', value: languages.join(', ') },
];

export default function About() {
  return (
    <section id="about" className="scroll-mt-28 py-24 sm:py-32">
      <Shell>
        <SectionHead
          index="01"
          eyebrow="About"
          title="I like problems that start messy."
        />

        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <Reveal delay={0.05} className="lg:col-span-7">
            <div className="space-y-6 text-[1.02rem] leading-[1.75] text-ink-soft sm:text-[1.075rem]">
              <p>
                Raw exports with three different date formats. A stock count that disagrees
                with the shelf. A stage, a running order, and a room full of people waiting.
                The work is the same shape every time.{' '}
                <span className="font-medium text-ink">
                  Find the structure, cut what does not belong, hand back something people
                  can actually use.
                </span>
              </p>
              <p>
                I studied Artificial Intelligence and Machine Learning at Srinivas Institute
                of Technology, and spent most of it building things that had to run for
                somebody else: a corrosion detector for industrial parts, a coral-health
                classifier, an inventory system a hydraulics business used every day. Now I
                am a Project Engineer at {profile.company}, working across automation, data
                engineering and analysis.
              </p>
              <p>
                The other half is language. I write poetry and long-form, I am working on
                books, and I host events. Anchoring turns out to be the live version of the
                same skill:{' '}
                <span className="voice-written">
                  know the material, read the room, land the point.
                </span>
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.15} className="lg:col-span-5">
            <div className="glass glass-edge rounded-4xl p-2">
              <dl className="divide-y divide-hairline/[var(--hairline-alpha)]">
                {glance.map(({ icon: Icon, label, value }) => (
                  <div key={label} className="flex items-start gap-4 px-5 py-5">
                    <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-full bg-iris/10 text-iris">
                      <Icon size={16} />
                    </span>
                    <div className="min-w-0">
                      <dt className="mono text-2xs uppercase tracking-widest text-ink-faint">
                        {label}
                      </dt>
                      <dd className="mt-1 text-[0.95rem] font-medium leading-snug text-ink">
                        {value}
                      </dd>
                    </div>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>
        </div>
      </Shell>
    </section>
  );
}

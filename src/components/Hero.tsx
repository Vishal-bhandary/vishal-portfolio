import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, Download, Github, Linkedin, Sparkles } from 'lucide-react';
import { profile, thesis, stats } from '../data/profile';
import { Shell } from './ui';
import portrait from '../assets/vishal-hero.jpg';

export default function Hero() {
  const still = useReducedMotion();

  // One orchestrated entrance rather than a dozen scattered ones.
  const rise = (i: number) => ({
    initial: { opacity: 0, y: still ? 0 : 18 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay: 0.08 * i, ease: [0.22, 1, 0.36, 1] as const },
  });

  // `overflow-x-clip`: the portrait's colour bleed is `-inset-8`, so it reaches
  // 32px past its column on each side and widens the document on a phone. It is
  // decorative, and past the viewport edge it is invisible regardless.
  return (
    <section id="top" className="relative overflow-x-clip pt-28 sm:pt-32 lg:pt-36">
      <Shell>
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* ---------------------------- thesis ---------------------------- */}
          <div className="lg:col-span-7">
            <motion.div {...rise(0)} className="flex flex-wrap items-center gap-2.5">
              <span className="glass glass-edge mono inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-2xs tracking-widest text-ink-soft">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-teal opacity-70" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-teal" />
                </span>
                {profile.role.toUpperCase()} · {profile.company.toUpperCase()}
              </span>
            </motion.div>

            <motion.h1
              {...rise(1)}
              className="mt-6 text-[clamp(2.6rem,7.2vw,5rem)] leading-[0.98]"
            >
              Vishal Aryav
              <br />
              <span className="text-gradient">Bhandary</span>
            </motion.h1>

            {/* The couplet. Two voices, deliberately set in two typefaces:
                the engineer, then the writer. */}
            <motion.div
              {...rise(2)}
              className="mt-7 space-y-1 border-l-2 border-iris/30 pl-5 sm:pl-6"
            >
              <p className="text-[clamp(1.1rem,2.3vw,1.6rem)] font-medium leading-snug text-ink">
                {thesis.built}
              </p>
              <p className="voice-written text-[clamp(1.15rem,2.4vw,1.7rem)] leading-snug">
                {thesis.written}
              </p>
            </motion.div>

            <motion.p
              {...rise(3)}
              className="mt-7 max-w-xl text-[0.975rem] leading-relaxed text-ink-soft sm:text-base"
            >
              {thesis.support}
            </motion.p>

            <motion.div {...rise(4)} className="mt-9 flex flex-wrap items-center gap-3">
              <a
                href="#work"
                className="group inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-medium text-ground transition-transform hover:-translate-y-0.5"
              >
                See the work
                <ArrowDown
                  size={15}
                  className="transition-transform group-hover:translate-y-0.5"
                />
              </a>
              <a
                href={profile.resume}
                download
                className="glass-strong glass-edge inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-medium text-ink transition-transform hover:-translate-y-0.5"
              >
                Résumé
                <Download size={15} className="text-ink-faint" />
              </a>

              <span
                aria-hidden
                className="hidden h-8 w-px bg-hairline/[var(--hairline-alpha)] sm:block"
              />

              <div className="flex items-center gap-2">
                <a
                  href={profile.links.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub profile"
                  className="grid h-11 w-11 place-items-center rounded-full border border-hairline/[var(--hairline-alpha)] text-ink-soft transition-colors hover:border-iris/50 hover:bg-iris/[0.07] hover:text-iris"
                >
                  <Github size={17} />
                </a>
                <a
                  href={profile.links.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn profile"
                  className="grid h-11 w-11 place-items-center rounded-full border border-hairline/[var(--hairline-alpha)] text-ink-soft transition-colors hover:border-iris/50 hover:bg-iris/[0.07] hover:text-iris"
                >
                  <Linkedin size={17} />
                </a>
              </div>
            </motion.div>

            {/* facts, not badges */}
            <motion.dl
              {...rise(5)}
              className="mt-11 flex flex-wrap gap-x-10 gap-y-5 border-t border-hairline/[var(--hairline-alpha)] pt-7"
            >
              {stats.map((s) => (
                <div key={s.label}>
                  <dt className="display text-2xl font-semibold text-ink sm:text-3xl">
                    {s.value}
                  </dt>
                  <dd className="mono mt-1 text-2xs uppercase tracking-widest text-ink-faint">
                    {s.label}
                  </dd>
                </div>
              ))}
            </motion.dl>
          </div>

          {/* ---------------------------- portrait -------------------------- */}
          <motion.div
            initial={{ opacity: 0, scale: still ? 1 : 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative lg:col-span-5"
          >
            {/* colour bleed picked from the photograph itself */}
            <div
              aria-hidden
              className="absolute -inset-8 -z-10 rounded-full opacity-70 blur-3xl"
              style={{
                background:
                  'radial-gradient(60% 55% at 30% 25%, rgb(var(--teal) / 0.35), transparent 70%), radial-gradient(55% 60% at 75% 70%, rgb(var(--amber) / 0.35), transparent 70%), radial-gradient(70% 70% at 50% 50%, rgb(var(--iris) / 0.3), transparent 70%)',
              }}
            />

            <div className="relative mx-auto max-w-sm lg:max-w-none">
              {/* Arch panel sitting behind him, edges peeking out at the sides. */}
              <div
                aria-hidden
                className="glass glass-edge absolute inset-x-6 bottom-0 top-8 rounded-t-[12rem] rounded-b-[2.5rem]"
              />

              {/* The photo fades out at the base instead of ending on a hard
                  rectangle, so he reads as standing on the page rather than
                  sitting in a box. */}
              <div className="relative overflow-hidden rounded-t-[12rem] rounded-b-[2.5rem]">
                <img
                  src={portrait}
                  alt={`${profile.name}, ${profile.role} at ${profile.company}`}
                  width={1000}
                  height={1778}
                  fetchPriority="high"
                  className="aspect-[3/4] w-full object-cover object-[center_12%]"
                  style={{
                    WebkitMaskImage:
                      'linear-gradient(180deg, #000 0%, #000 74%, rgba(0,0,0,0.35) 92%, transparent 100%)',
                    maskImage:
                      'linear-gradient(180deg, #000 0%, #000 74%, rgba(0,0,0,0.35) 92%, transparent 100%)',
                  }}
                />
                {!still && (
                  <span
                    aria-hidden
                    className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/3 animate-sheen bg-gradient-to-r from-transparent via-white/25 to-transparent"
                  />
                )}
              </div>
            </div>

            {/* Two cards, one per identity. The duality stated once, quietly. */}
            <motion.div
              initial={{ opacity: 0, y: still ? 0 : 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.75 }}
              className="glass-strong glass-edge absolute -left-3 top-10 hidden rounded-2xl px-4 py-3 sm:block lg:-left-8"
            >
              <p className="mono text-2xs uppercase tracking-widest text-iris">Now</p>
              <p className="mt-1 text-sm font-medium leading-tight text-ink">
                {profile.role}
                <span className="block text-xs font-normal text-ink-faint">
                  {profile.company}
                </span>
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: still ? 0 : 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.92 }}
              className="glass-strong glass-edge absolute -right-2 bottom-10 hidden rounded-2xl px-4 py-3 sm:block lg:-right-7"
            >
              <p className="mono flex items-center gap-1.5 text-2xs uppercase tracking-widest text-amber">
                <Sparkles size={11} />
                Also
              </p>
              <p className="mt-1 text-sm font-medium leading-tight text-ink">
                Poetry, books
                <span className="block text-xs font-normal text-ink-faint">
                  and a microphone
                </span>
              </p>
            </motion.div>
          </motion.div>
        </div>
      </Shell>
    </section>
  );
}

import { Mail, Phone, Github, Linkedin, MapPin, ArrowUpRight } from 'lucide-react';
import { profile } from '../data/profile';
import { Shell, Reveal, SectionHead } from './ui';

const channels = [
  {
    icon: Mail,
    label: 'Email',
    value: profile.email,
    href: `mailto:${profile.email}`,
    external: false,
  },
  {
    icon: Phone,
    label: 'Phone',
    value: profile.phone,
    href: `tel:${profile.phone.replace(/\s/g, '')}`,
    external: false,
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    value: '/in/vishal-aryav-bhandary',
    href: profile.links.linkedin,
    external: true,
  },
  {
    icon: Github,
    label: 'GitHub',
    value: '@Vishal-bhandary',
    href: profile.links.github,
    external: true,
  },
];

export default function Contact() {
  return (
    <section id="contact" className="scroll-mt-28 py-24 sm:py-32">
      <Shell>
        <SectionHead
          index="06"
          eyebrow="Contact"
          title={
            <>
              Got something that needs building,{' '}
              <span className="voice-written">or hosting?</span>
            </>
          }
          lede="Data and automation work, machine-learning problems, writing commissions, or an event that needs an anchor. Any of it."
        />

        <Reveal>
          <div className="glass-strong glass-edge overflow-hidden rounded-[2.5rem] p-7 sm:p-12">
            <a
              href={`mailto:${profile.email}`}
              className="group block border-b border-hairline/[var(--hairline-alpha)] pb-10"
            >
              <span className="mono text-2xs uppercase tracking-widest text-ink-faint">
                Start here
              </span>
              <span className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3">
                <span className="display break-all text-[clamp(1.4rem,4.4vw,3rem)] font-medium leading-none text-ink">
                  {profile.email}
                </span>
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-ink text-ground transition-transform group-hover:-translate-y-1 group-hover:translate-x-1">
                  <ArrowUpRight size={20} />
                </span>
              </span>
            </a>

            <div className="mt-10 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
              {channels.map(({ icon: Icon, label, value, href, external }) => (
                <a
                  key={label}
                  href={href}
                  {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
                  className="group flex items-start gap-3.5"
                >
                  <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-full bg-iris/10 text-iris transition-colors group-hover:bg-iris group-hover:text-white">
                    <Icon size={15} />
                  </span>
                  <span className="min-w-0">
                    <span className="mono block text-2xs uppercase tracking-widest text-ink-faint">
                      {label}
                    </span>
                    <span className="link-underline mt-1 block break-words text-[0.925rem] font-medium text-ink">
                      {value}
                    </span>
                  </span>
                </a>
              ))}
            </div>

            <p className="mono mt-10 flex items-center gap-2 border-t border-hairline/[var(--hairline-alpha)] pt-6 text-2xs uppercase tracking-widest text-ink-faint">
              <MapPin size={12} />
              {profile.location} · usually replies within a day
            </p>
          </div>
        </Reveal>
      </Shell>
    </section>
  );
}

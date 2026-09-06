import { Github, Linkedin, Mail, ArrowUp } from 'lucide-react';
import { profile, thesis } from '../data/profile';
import { Shell } from './ui';

const socials = [
  { icon: Github, href: profile.links.github, label: 'GitHub' },
  { icon: Linkedin, href: profile.links.linkedin, label: 'LinkedIn' },
  { icon: Mail, href: `mailto:${profile.email}`, label: 'Email' },
];

export default function Footer() {
  return (
    <footer className="border-t border-hairline/[var(--hairline-alpha)] py-10">
      <Shell>
        <div className="flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-semibold text-ink">{profile.name}</p>
            <p className="voice-written mt-1 text-[0.95rem]">{thesis.written}</p>
          </div>

          <div className="flex items-center gap-1">
            {socials.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                {...(href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}
                aria-label={label}
                className="grid h-10 w-10 place-items-center rounded-full text-ink-soft transition-colors hover:bg-ink/[0.06] hover:text-ink"
              >
                <Icon size={16} />
              </a>
            ))}
            <a
              href="#top"
              aria-label="Back to top"
              className="ml-2 grid h-10 w-10 place-items-center rounded-full border border-hairline/[var(--hairline-alpha)] text-ink-soft transition-colors hover:border-iris/40 hover:text-iris"
            >
              <ArrowUp size={16} />
            </a>
          </div>
        </div>

        <p className="mono mt-8 border-t border-hairline/[var(--hairline-alpha)] pt-6 text-2xs uppercase tracking-widest text-ink-faint">
          © {new Date().getFullYear()} {profile.name} · Built with React, Tailwind and Motion
        </p>
      </Shell>
    </footer>
  );
}

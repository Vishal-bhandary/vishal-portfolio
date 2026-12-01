import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, Sun, Moon, ArrowUpRight } from 'lucide-react';
import { profile, sections } from '../data/profile';
import { useTheme } from '../ThemeProvider';

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Stop the page scrolling behind the open mobile sheet.
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-5">
      <nav
        className={`glass-edge mx-auto flex max-w-shell items-center gap-3 rounded-full pl-4 pr-3 transition-all duration-500 sm:pl-5 sm:pr-4 ${
          scrolled ? 'glass-strong py-2' : 'glass py-2.5'
        }`}
      >
        {/* monogram */}
        <a href="#top" className="group flex shrink-0 items-center gap-2.5" aria-label="Back to top">
          <span className="grid h-8 w-8 place-items-center rounded-full bg-gradient-to-br from-iris to-iris-deep text-sm font-semibold text-white shadow-sm">
            V
          </span>
          <span className="hidden text-sm font-semibold tracking-tight text-ink sm:block">
            {profile.name.split(' ')[0]}{' '}
            <span className="text-ink-faint">{profile.name.split(' ').slice(1).join(' ')}</span>
          </span>
        </a>

        <div className="mx-auto hidden items-center gap-1 lg:flex">
          {sections.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="rounded-full px-3.5 py-1.5 text-sm text-ink-soft transition-colors hover:bg-ink/[0.05] hover:text-ink"
            >
              {s.label}
            </a>
          ))}
        </div>

        <div className="ml-auto flex items-center gap-1.5 lg:ml-0">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            className="grid h-9 w-9 place-items-center rounded-full text-ink-soft transition-colors hover:bg-ink/[0.05] hover:text-ink"
          >
            {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
          </button>

          <a
            href="#contact"
            className="hidden items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-sm font-medium text-ground transition-transform hover:-translate-y-0.5 sm:inline-flex"
          >
            Get in touch
            <ArrowUpRight size={14} />
          </a>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            className="grid h-9 w-9 place-items-center rounded-full text-ink transition-colors hover:bg-ink/[0.05] lg:hidden"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="glass-strong glass-edge mx-auto mt-2 max-w-shell overflow-hidden rounded-3xl p-2 lg:hidden"
          >
            {sections.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                onClick={() => setOpen(false)}
                className="flex items-center justify-between rounded-2xl px-4 py-3 text-[0.95rem] text-ink-soft transition-colors hover:bg-ink/[0.05] hover:text-ink"
              >
                {s.label}
                <ArrowUpRight size={15} className="text-ink-faint" />
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="mt-1 flex items-center justify-center gap-1.5 rounded-2xl bg-ink px-4 py-3 text-sm font-medium text-ground"
            >
              Get in touch
              <ArrowUpRight size={14} />
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

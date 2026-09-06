import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { sections } from '../data/profile';

const NODES = [{ id: 'top', label: 'Top' }, ...sections];
const RAIL_H = 268; // px, fixed so the gradient inside the fill never squashes

/**
 * The page read as a pipeline. Nodes mark each stage; the line fills as
 * you descend and turns from violet to terracotta at the point where the
 * engineering work hands over to the writing.
 */
export default function Rail() {
  const [active, setActive] = useState('top');
  const { scrollYProgress } = useScroll();
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.4 });

  useEffect(() => {
    const targets = NODES.map((n) =>
      n.id === 'top' ? document.body : document.getElementById(n.id),
    ).filter(Boolean) as HTMLElement[];

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (visible) setActive(visible.target.id || 'top');
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );

    targets.forEach((t) => observer.observe(t));

    const onScroll = () => {
      if (window.scrollY < 240) setActive('top');
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <nav
      aria-label="Section progress"
      className="pointer-events-none fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 xl:block"
    >
      <div className="relative flex flex-col items-center" style={{ height: RAIL_H }}>
        {/* unfilled track */}
        <span className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-hairline/[var(--hairline-alpha)]" />

        {/* filled portion: clipped, not scaled, so the gradient holds its
            position and the colour genuinely changes as you pass Beyond */}
        <motion.span
          className="absolute left-1/2 top-0 w-px -translate-x-1/2 overflow-hidden"
          style={{ height: fill, transformOrigin: 'top', scaleY: 1 }}
        >
          <span
            className="block w-px"
            style={{
              height: RAIL_H,
              background:
                'linear-gradient(180deg, rgb(var(--iris)) 0%, rgb(var(--iris)) 58%, rgb(var(--amber)) 76%, rgb(var(--amber)) 100%)',
            }}
          />
        </motion.span>

        {NODES.map((node) => {
          const isActive = active === node.id;
          const isBeyond = node.id === 'beyond' || node.id === 'contact';
          return (
            <a
              key={node.id}
              href={node.id === 'top' ? '#top' : `#${node.id}`}
              className="group pointer-events-auto relative flex flex-1 items-center justify-center"
              aria-current={isActive ? 'true' : undefined}
            >
              <span className="sr-only">{node.label}</span>

              {/* Label on hover only. A persistent one would sit on top of the
                  hero photo at 1280px, and the nav already says where you are. */}
              <span
                className={`glass mono absolute right-6 translate-x-1 whitespace-nowrap rounded-full px-2.5 py-1 text-2xs tracking-widest opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 ${
                  isBeyond ? 'text-amber' : 'text-iris'
                }`}
              >
                {node.label.toLowerCase()}
              </span>

              <span
                className={`relative z-10 rounded-full transition-all duration-300 ${
                  isActive
                    ? `h-2.5 w-2.5 ${isBeyond ? 'bg-amber' : 'bg-iris'}`
                    : 'h-1.5 w-1.5 bg-ink-faint/50 group-hover:bg-ink-soft'
                }`}
              />
              {isActive && (
                <motion.span
                  layoutId="rail-halo"
                  className={`absolute h-6 w-6 rounded-full ${
                    isBeyond ? 'bg-amber/15' : 'bg-iris/15'
                  }`}
                  transition={{ type: 'spring', stiffness: 320, damping: 30 }}
                />
              )}
            </a>
          );
        })}
      </div>
    </nav>
  );
}

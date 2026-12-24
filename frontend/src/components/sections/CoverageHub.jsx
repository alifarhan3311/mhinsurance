import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { animate, motion, useInView, useMotionValueEvent, useScroll } from 'framer-motion';
import { ShieldCheck } from 'lucide-react';
import clsx from 'clsx';
import { HOME } from '../../content/home.js';
import { useMotion } from '../../hooks/useMotion.js';
import { REVEAL } from '../animations/easing.js';
import { Button, Dot, Panel, SectionHeading, ServiceIcon } from '../ui/index.js';

const { title, intro, all, tiles, bundleTitle, before, from, unit, bundleNote, bundleCta } = HOME.hub;
const angle = (index) => (index / tiles.length) * 2 * Math.PI - Math.PI / 2;

/** Service tiles around a shield, joined to it by lines. `open` spreads them out. */
function Hub({ open, reduced }) {
  const move = (delay) => (reduced ? { duration: 0.01 } : { duration: 0.9, ease: REVEAL, delay });
  return (
    <div className="relative size-[calc(2*var(--r)+var(--tile))] [--r:min(8.25rem,36vw)] [--tile:4.75rem] sm:[--r:clamp(9rem,calc(50svh-10rem),14rem)] sm:[--tile:6.5rem]">
      <svg aria-hidden="true" viewBox="-50 -50 100 100" className="absolute inset-0 size-full overflow-visible">
        {tiles.map(({ service }, index) => (
          <motion.line
            key={service}
            x1="0"
            y1="0"
            x2={Math.cos(angle(index)) * 40}
            y2={Math.sin(angle(index)) * 40}
            stroke="#fff"
            strokeWidth="0.4"
            initial={false}
            animate={{ pathLength: open ? 1 : 0, opacity: open ? 1 : 0 }}
            transition={move(open ? 0.15 + index * 0.05 : 0)}
          />
        ))}
      </svg>
      <ul>
        {tiles.map(({ label, service }, index) => {
          const x = Math.cos(angle(index)).toFixed(4);
          const y = Math.sin(angle(index)).toFixed(4);
          return (
            <motion.li
              key={service}
              className="absolute left-1/2 top-1/2 -ml-[calc(var(--tile)/2)] -mt-[calc(var(--tile)/2)] size-[--tile]"
              initial={false}
              animate={{
                x: open ? `calc(var(--r) * ${x})` : '0rem',
                y: open ? `calc(var(--r) * ${y})` : '0rem',
                scale: open ? 1 : 0.6,
                opacity: open ? 1 : 0,
              }}
              transition={move(index * 0.05)}
            >
              <Link
                to={`/services/${service}`}
                className="grid size-full place-content-center justify-items-center gap-1.5 rounded-card bg-white text-xs font-medium transition-colors duration-300 hover:bg-ink hover:text-white sm:gap-2 sm:rounded-panel sm:text-sm"
              >
                <ServiceIcon slug={service} className="size-5 sm:size-6" />
                {label}
              </Link>
            </motion.li>
          );
        })}
      </ul>
      <div className="absolute left-1/2 top-1/2 grid size-20 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-card bg-ink text-white sm:size-32 sm:rounded-panel">
        <ShieldCheck aria-hidden="true" strokeWidth={1.5} className="size-9 sm:size-14" />
      </div>
    </div>
  );
}

/** The old way struck out, and the number counting down to one. */
function Bundle({ active, reduced }) {
  const number = useRef(null);
  useEffect(() => {
    if (reduced || !active) return undefined;
    const controls = animate(from, 1, {
      duration: 1.2,
      delay: 0.7,
      ease: REVEAL,
      onUpdate: (value) => {
        if (number.current) number.current.textContent = Math.round(value);
      },
    });
    return () => controls.stop();
  }, [active, reduced]);

  const enter = (delay) => ({
    initial: false,
    animate: active ? { opacity: 1, y: 0 } : { opacity: 0, y: 32 },
    transition: reduced ? { duration: 0.01 } : { duration: 0.7, ease: REVEAL, delay: active ? delay : 0 },
  });

  return (
    <div className="flex flex-col items-center text-center">
      <motion.div {...enter(0.1)} className="grid size-16 place-items-center rounded-card bg-ink text-white sm:size-20">
        <ShieldCheck aria-hidden="true" strokeWidth={1.5} className="size-8 sm:size-9" />
      </motion.div>
      <motion.h2 {...enter(0.2)} className="mt-8 text-title">
        {bundleTitle.slice(0, -1)}
        <Dot />
      </motion.h2>
      <motion.p {...enter(0.3)} className="relative mt-3 text-heading text-stone-600">
        <s className="no-underline">{before}</s>
        <motion.span
          aria-hidden="true"
          className="absolute -inset-x-2 top-1/2 h-1 origin-left rounded-full bg-amber"
          initial={false}
          animate={{ scaleX: active ? 1 : 0 }}
          transition={reduced ? { duration: 0.01 } : { duration: 0.5, ease: REVEAL, delay: active ? 0.7 : 0 }}
        />
      </motion.p>
      <motion.p {...enter(0.4)} className="flex items-baseline gap-3 font-medium tracking-tighter">
        <span className="sr-only">1</span>
        <span
          ref={number}
          aria-hidden="true"
          className="text-[clamp(9rem,30svh,20rem)] leading-[0.95] tabular-nums tracking-[-0.07em]"
        >
          1
        </span>
        <span className="text-title text-stone-600">{unit}</span>
      </motion.p>
      <motion.div {...enter(0.55)} className="mt-6 flex flex-col items-center gap-4 sm:flex-row">
        <Button to={bundleCta.to} variant="accent" size="lg" arrow>
          {bundleCta.label}
        </Button>
        <p className="text-stone-600">{bundleNote}</p>
      </motion.div>
    </div>
  );
}

function Intro({ className }) {
  return (
    <div className={className}>
      <SectionHeading title={title} intro={intro} />
      <Button to={all.to} variant="secondary" className="mt-6">
        {all.label}
      </Button>
    </div>
  );
}

/**
 * Stays on screen while the page scrolls: the tiles spread out from the shield, then
 * fold back into it and make way for the closing message.
 * Reduced motion: both parts are shown one after the other.
 */
export default function CoverageHub() {
  const { reduced } = useMotion();
  const ref = useRef(null);
  const [folded, setFolded] = useState(false);
  const seen = useInView(ref, { once: true, margin: '0px 0px -45% 0px' });
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  useMotionValueEvent(scrollYProgress, 'change', (progress) => setFolded(progress > 0.5));

  if (reduced) {
    return (
      <Panel className="mt-frame grid justify-items-center gap-20 px-gutter py-section">
        <Intro className="text-center" />
        <Hub open reduced />
        <Bundle active reduced />
      </Panel>
    );
  }

  return (
    <section ref={ref} className="relative mt-frame h-[230svh]">
      <div className="sticky top-0 h-svh min-h-[40rem] pb-[calc(theme(spacing.24)+theme(spacing.frame))] pt-header md:pb-frame">
        <Panel as="div" className="h-full">
          <div
            inert={folded ? '' : undefined}
            className={clsx(
              'absolute inset-0 flex flex-col items-center justify-center gap-6 px-gutter transition-opacity duration-500 lg:justify-center',
              folded && 'opacity-0',
            )}
          >
            <Intro className="max-w-sm text-center lg:absolute lg:bottom-12 lg:left-12 lg:max-w-[17rem] lg:text-left xl:max-w-sm [&_h2]:text-3xl xl:[&_h2]:text-5xl [&_p]:hidden lg:[&_p]:block" />
            <div className="lg:translate-x-32 xl:translate-x-0">
              <Hub open={seen && !folded} />
            </div>
          </div>
          <div
            inert={folded ? undefined : ''}
            className="absolute inset-0 grid place-content-center px-gutter"
          >
            <Bundle active={folded} />
          </div>
        </Panel>
      </div>
    </section>
  );
}

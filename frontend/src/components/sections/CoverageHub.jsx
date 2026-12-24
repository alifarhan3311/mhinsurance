import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { animate, motion } from 'framer-motion';
import { HERO_IMAGES } from '../../content/heroImages.js';
import { HOME } from '../../content/home.js';
import { REVEAL } from '../animations/easing.js';
import { Button, Dot, Panel, SectionHeading, ServiceIcon } from '../ui/index.js';

const { title, intro, all, tiles, bundleTitle, before, from, unit, bundleNote, bundleCta } = HOME.hub;
const angle = (index) => (index / tiles.length) * 2 * Math.PI - Math.PI / 2;

/** The place of the shield. Without `shieldRef`, a photo fills it. */
function Shield({ shieldRef, className }) {
  const { thumb } = HERO_IMAGES[HOME.hero.scenes[0].image];
  if (shieldRef) return <div ref={shieldRef} aria-hidden="true" className={className} />;
  return <img src={thumb.webp} alt="" className={`shield-mask object-cover ${className}`} />;
}

/**
 * Service tiles around a shield, joined to it by lines. `open` spreads them out.
 * With `shieldRef`, the middle is left free for the photo of the home page.
 */
export function Hub({ open, reduced, shieldRef }) {
  const move = (delay) => (reduced ? { duration: 0.01 } : { duration: 0.9, ease: REVEAL, delay });
  return (
    <div className="relative size-[calc(2*var(--r)+var(--tile))] [--r:min(8.25rem,36vw)] [--tile:4.75rem] sm:[--r:clamp(9rem,calc(50svh-10rem),14rem)] sm:[--tile:6.5rem] [@media(max-height:720px)]:[--r:7rem] [@media(max-height:720px)]:[--tile:4rem] [@media(max-height:720px)]:sm:[--r:calc(50svh-9.5rem)] [@media(max-height:720px)]:sm:[--tile:5rem]">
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
      <Shield
        shieldRef={shieldRef}
        className="absolute left-1/2 top-1/2 h-[6.6rem] w-24 -translate-x-1/2 -translate-y-1/2 sm:h-[9.9rem] sm:w-36"
      />
    </div>
  );
}

/** The old way struck out, and the number counting down to one. */
export function Bundle({ active, reduced, shieldRef }) {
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
      <Shield shieldRef={shieldRef} className="h-[5.5rem] w-20 sm:h-[6.6rem] sm:w-24" />
      <motion.h2 {...enter(0.2)} className="mt-6 text-title">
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
          className="text-[clamp(6rem,18svh,18rem)] sm:text-[clamp(9rem,26svh,18rem)] leading-[0.95] tabular-nums tracking-[-0.07em]"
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

export function HubIntro({ className }) {
  return (
    <div className={className}>
      <SectionHeading title={title} intro={intro} />
      <Button to={all.to} variant="secondary" className="mt-6 [@media(max-height:720px)]:max-lg:hidden">
        {all.label}
      </Button>
    </div>
  );
}

/** The hub and its message one after the other, for visitors who asked for less motion. */
export default function CoverageHub() {
  return (
    <Panel className="mt-frame grid justify-items-center gap-20 px-gutter py-section">
      <HubIntro className="text-center" />
      <Hub open reduced />
      <Bundle active reduced />
    </Panel>
  );
}

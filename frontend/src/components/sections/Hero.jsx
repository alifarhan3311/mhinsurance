import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Pause, Play } from 'lucide-react';
import clsx from 'clsx';
import { HERO_IMAGES } from '../../content/heroImages.js';
import { HOME } from '../../content/home.js';
import { SERVICES, getService } from '../../content/services.js';
import { useMotion } from '../../hooks/useMotion.js';
import { useHeaderOverPhoto } from '../../store/header.js';
import { REVEAL } from '../animations/easing.js';
import { Button, Dot, Panel, ServiceIcon } from '../ui/index.js';

const RING = 2 * Math.PI * 20;

/** Full-screen photo behind the headline. Phones held upright get their own crop. */
function Scene({ image, active, first, reduced }) {
  const { wide, tall, blur } = HERO_IMAGES[image];
  return (
    <motion.picture
      aria-hidden="true"
      className="absolute inset-0 -z-20 bg-cover bg-center"
      style={{ backgroundImage: `url(${blur})` }}
      initial={false}
      animate={{ opacity: active ? 1 : 0, scale: active || reduced ? 1 : 1.08 }}
      transition={
        reduced ? { duration: 0.01 } : { opacity: { duration: 0.9 }, scale: { duration: 1.6, ease: REVEAL } }
      }
    >
      <source media="(max-aspect-ratio: 4/5)" type="image/avif" srcSet={tall.avif} />
      <source media="(max-aspect-ratio: 4/5)" srcSet={tall.webp} />
      <source type="image/avif" srcSet={wide.avif} sizes="100vw" />
      <img
        src={wide.webp}
        alt=""
        className="size-full object-cover object-bottom"
        {...(first && { fetchpriority: 'high' })}
      />
    </motion.picture>
  );
}

/** Small photo cards. The one for the current scene opens and links to its service. */
function SceneCard({ scene, active, playing, onSelect, onDone }) {
  const { choose } = HOME.hero;
  const { thumb } = HERO_IMAGES[scene.image];
  const service = getService(scene.service);
  const photo = (
    <picture className="absolute inset-0">
      <source type="image/avif" srcSet={thumb.avif} />
      <img src={thumb.webp} alt="" loading="lazy" className="size-full object-cover" />
    </picture>
  );

  return (
    <li
      className={clsx(
        'relative h-24 min-w-0 overflow-hidden rounded-card transition-[flex-grow,flex-basis] duration-700 ease-reveal sm:h-28',
        active ? 'grow basis-52 sm:basis-80' : 'grow-0 basis-10 sm:basis-28',
      )}
    >
      {active ? (
        <Link
          to={`/services/${service.slug}`}
          className="group flex h-full gap-3 rounded-card border border-white/25 bg-ink/55 p-1.5 backdrop-blur-md"
        >
          <span className="relative hidden w-24 shrink-0 overflow-hidden rounded-[1rem] sm:block">{photo}</span>
          <span className="flex min-w-0 flex-1 flex-col py-1.5 pl-2 sm:pl-0">
            <span className="flex items-center gap-1.5 font-medium">
              <ServiceIcon slug={service.slug} className="size-4" />
              {scene.label}
            </span>
            <span className="mt-1 hidden text-xs leading-snug text-white/85 xl:line-clamp-3 xl:pr-12">{service.oneLiner}</span>
          </span>
          <span className="absolute bottom-3 right-3 grid size-11 place-items-center">
            <svg viewBox="0 0 44 44" className="absolute inset-0 -rotate-90" fill="none" strokeWidth="2">
              {playing && (
                <circle
                  cx="22"
                  cy="22"
                  r="20"
                  stroke="#FFB648"
                  strokeDasharray={RING}
                  className="animate-ring"
                  onAnimationEnd={onDone}
                />
              )}
            </svg>
            <span className="grid size-8 place-items-center rounded-full bg-amber text-ink">
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </span>
          </span>
        </Link>
      ) : (
        <button
          type="button"
          onClick={onSelect}
          aria-label={`${choose}: ${scene.label}`}
          className="group relative size-full overflow-hidden rounded-card outline-offset-[-4px]"
        >
          {photo}
          <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink/80 to-ink/0 transition-opacity group-hover:opacity-60" />
          <span aria-hidden="true" className="absolute inset-x-3 bottom-2.5 hidden items-center gap-1.5 text-sm sm:flex">
            <ServiceIcon slug={scene.service} className="size-4" />
            {scene.label}
          </span>
        </button>
      )}
    </li>
  );
}

export default function Hero() {
  const { title, lead, intro, primary, secondary, count, licence, choose, pause, play, scenes } = HOME.hero;
  const { reduced } = useMotion();
  const ref = useRef(null);
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  // The other photos wait until the first one and the page have loaded.
  const [loadAll, setLoadAll] = useState(false);
  useHeaderOverPhoto(ref);

  useEffect(() => {
    const timer = setTimeout(() => setLoadAll(true), 2500);
    return () => clearTimeout(timer);
  }, []);

  const playing = !paused && !reduced && loadAll;
  const enter = (delay) => ({
    initial: reduced ? false : { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, ease: REVEAL, delay },
  });
  const line = 'block overflow-hidden pb-[0.16em] -mb-[0.16em]';

  return (
    <Panel
      ref={ref}
      tone="photo"
      className="mt-frame flex h-[calc(100svh-7.5rem)] min-h-[36rem] flex-col items-center px-4 pb-4 pt-28 text-center sm:px-6 sm:pb-6 md:h-[calc(100svh-2*theme(spacing.frame))] lg:min-h-[42rem] lg:pt-32"
    >
      {scenes.map(({ image }, index) =>
        index === current || loadAll ? (
          <Scene key={image} image={image} active={index === current} first={index === 0} reduced={reduced} />
        ) : null,
      )}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(to_bottom,rgba(20,18,14,0.5),rgba(20,18,14,0.34)_48%,rgba(20,18,14,0.05)_66%,rgba(20,18,14,0.5))]"
      />

      <h1 className="text-hero">
        <span className="sr-only">{title}</span>
        <span aria-hidden="true">
          <span className={line}>
            <motion.span
              className="block"
              initial={reduced ? false : { y: '110%' }}
              animate={{ y: 0 }}
              transition={{ duration: 0.9, ease: REVEAL, delay: 0.15 }}
            >
              {lead}
            </motion.span>
          </span>
          <span className={clsx(line, 'relative')}>
            <AnimatePresence mode="popLayout" initial={!reduced}>
              <motion.span
                key={scenes[current].word}
                className="block"
                initial={reduced ? false : { y: '110%' }}
                animate={{ y: 0 }}
                exit={reduced ? { opacity: 0 } : { y: '-110%' }}
                transition={{ duration: reduced ? 0.01 : 0.8, ease: REVEAL }}
              >
                {scenes[current].word}
                <Dot />
              </motion.span>
            </AnimatePresence>
          </span>
        </span>
      </h1>

      <motion.p {...enter(0.45)} className="mt-5 max-w-[36ch] text-lead sm:max-w-[44ch]">
        {intro}
      </motion.p>
      <motion.div {...enter(0.55)} className="mt-6 flex justify-center gap-2">
        <Button to={primary.to} variant="accent" size="lg" arrow>
          {primary.label}
        </Button>
        {/* Phones get this link further down the page. */}
        <Button to={secondary.to} variant="outline" size="lg" className="hidden sm:inline-flex">
          {secondary.label}
        </Button>
      </motion.div>

      <motion.div
        {...enter(0.7)}
        className="mt-auto flex w-full items-end justify-between gap-8 pt-6 text-left"
      >
        <div className="hidden max-w-60 lg:block">
          <p className="text-6xl font-medium tracking-tighter">{SERVICES.length}</p>
          <p className="mt-1">{count}</p>
          <p className="mt-3 text-sm text-white/80">{licence}</p>
        </div>
        <div className="flex w-full min-w-0 items-center gap-2 lg:w-[min(52rem,64%)]">
          {!reduced && (
            <button
              type="button"
              onClick={() => setPaused(!paused)}
              aria-label={paused ? play : pause}
              className="grid size-11 shrink-0 place-items-center rounded-full border border-white/45 transition-colors hover:bg-white hover:text-ink"
            >
              {paused ? <Play aria-hidden="true" className="size-4" /> : <Pause aria-hidden="true" className="size-4" />}
            </button>
          )}
          <ul aria-label={choose} className="flex min-w-0 grow gap-1.5 sm:gap-2">
            {scenes.map((scene, index) => (
              <SceneCard
                key={scene.image}
                scene={scene}
                active={index === current}
                playing={playing}
                onSelect={() => setCurrent(index)}
                onDone={() => setCurrent((current + 1) % scenes.length)}
              />
            ))}
          </ul>
        </div>
      </motion.div>
    </Panel>
  );
}

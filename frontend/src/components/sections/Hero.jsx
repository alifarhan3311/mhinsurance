import { forwardRef, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Pause, Play } from 'lucide-react';
import clsx from 'clsx';
import { HERO_IMAGES } from '../../content/heroImages.js';
import { HOME } from '../../content/home.js';
import { getService } from '../../content/services.js';
import { useMotion } from '../../hooks/useMotion.js';
import { REVEAL } from '../animations/easing.js';
import { Button, Dot, ServiceIcon } from '../ui/index.js';

const RING = 2 * Math.PI * 20;

/** Full-screen photo behind the headline. Phones held upright get their own crop. */
function Scene({ image, active, first, reduced }) {
  const { wide, tall, blur } = HERO_IMAGES[image];
  return (
    <motion.picture
      aria-hidden="true"
      className="absolute inset-0 bg-cover bg-center"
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
        'relative h-24 min-w-0 overflow-hidden rounded-card transition-[flex-grow,flex-basis] duration-700 ease-reveal sm:h-28 [@media(max-height:760px)]:h-24',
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

/**
 * Full-screen photos with one giant word that changes with them.
 * ShieldStory passes the styles that close the photo into a shield, and `away` once
 * the text has gone.
 */
const Hero = forwardRef(function Hero(
  { style, photoStyle, textStyle, away = false, className = 'relative' },
  outerRef,
) {
  const { title, lead, intro, primary, secondary, licence, choose, pause, play, scenes } = HOME.hero;
  const { reduced } = useMotion();
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  // The other photos wait until the first one and the page have loaded.
  const [loadAll, setLoadAll] = useState(false);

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
  const moveUp = { duration: 0.9, ease: REVEAL };

  return (
    <motion.div
      ref={outerRef}
      style={style}
      className={clsx(
        'on-ink isolate mx-frame mt-frame h-[calc(100svh-7.5rem)] min-h-[34rem] overflow-clip rounded-panel text-white md:h-[calc(100svh-2*theme(spacing.frame))]',
        className,
      )}
    >
      <motion.div style={photoStyle} className="absolute inset-0 -z-20">
        {scenes.map(({ image }, index) =>
          index === current || loadAll ? (
            <Scene key={image} image={image} active={index === current} first={index === 0} reduced={reduced} />
          ) : null,
        )}
      </motion.div>
      <motion.div
        style={textStyle && { opacity: textStyle.opacity }}
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(to_bottom,rgba(20,18,14,0.45),rgba(20,18,14,0.05)_35%,rgba(20,18,14,0.25)_50%,rgba(20,18,14,0.78)_80%,rgba(20,18,14,0.85))] lg:bg-[radial-gradient(ellipse_50%_55%_at_90%_12%,rgba(20,18,14,0.6),rgba(20,18,14,0)),linear-gradient(to_bottom,rgba(20,18,14,0.45),rgba(20,18,14,0.05)_35%,rgba(20,18,14,0.25)_50%,rgba(20,18,14,0.78)_80%,rgba(20,18,14,0.85))]"
      />

      <motion.div
        style={textStyle}
        inert={away ? '' : undefined}
        className="relative flex h-full flex-col justify-end px-4 pb-4 sm:px-6 lg:pb-6"
      >
        <h1 className="lg:order-last">
          <span className="sr-only">{title}</span>
          <span aria-hidden="true">
            <span className="block overflow-hidden pb-[0.16em] text-title font-medium lg:flex lg:min-h-28 lg:items-end lg:pb-3">
              <motion.span
                className="block"
                initial={reduced ? false : { y: '120%' }}
                animate={{ y: 0 }}
                transition={{ ...moveUp, delay: 0.15 }}
              >
                {lead}
              </motion.span>
            </span>
            {/* The margin lines the letters up with the text above them. */}
            <span className="relative -mb-[0.05em] -ml-[0.05em] block overflow-hidden whitespace-nowrap pb-[0.2em] pt-[0.05em] text-giant">
              <AnimatePresence mode="popLayout" initial={!reduced}>
                <motion.span
                  key={scenes[current].word}
                  className="block w-fit pl-[0.01em] pr-[0.1em]"
                  initial={reduced ? false : { y: '125%' }}
                  animate={{ y: 0 }}
                  exit={reduced ? { opacity: 0 } : { y: '-125%' }}
                  transition={reduced ? { duration: 0.01 } : moveUp}
                >
                  {scenes[current].word}
                  <Dot />
                </motion.span>
              </AnimatePresence>
            </span>
          </span>
        </h1>

        <motion.div {...enter(0.45)} className="lg:absolute lg:right-6 lg:top-28 lg:w-[27.5rem] [@media(max-height:640px)]:lg:top-24">
          <p className="max-w-[40ch] lg:text-lead">{intro}</p>
          <div className="mt-5 flex flex-wrap gap-2">
            <Button to={primary.to} variant="accent" size="lg" arrow>
              {primary.label}
            </Button>
            {/* Phones get this link further down the page. */}
            <Button to={secondary.to} variant="outline" size="lg" className="hidden sm:inline-flex">
              {secondary.label}
            </Button>
          </div>
          <p className="mt-5 hidden text-sm text-white/85 lg:block [@media(max-height:760px)]:lg:hidden">{licence}</p>
        </motion.div>

        <motion.div
          {...enter(0.7)}
          className="mt-5 flex w-full min-w-0 items-center gap-2 lg:absolute lg:bottom-[calc(min(19.4vw,30svh)*0.98+2.25rem)] lg:right-6 lg:w-[min(46rem,56%)]"
        >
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
        </motion.div>
      </motion.div>
    </motion.div>
  );
});

export default Hero;

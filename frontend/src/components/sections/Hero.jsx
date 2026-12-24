import { forwardRef, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Pause, Play } from 'lucide-react';
import clsx from 'clsx';
import { HERO_IMAGES } from '../../content/heroImages.js';
import { HOME } from '../../content/home.js';
import { useMotion } from '../../hooks/useMotion.js';
import { REVEAL } from '../animations/easing.js';
import { Dot, ServiceIcon } from '../ui/index.js';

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

/** One tap from here to a quote for that type of insurance. */
function QuickQuote() {
  const { ask, unsure, secondary } = HOME.hero;
  return (
    <div className="off-ink rounded-panel bg-white p-3 text-ink sm:p-4">
      <h2 className="px-1.5 pt-1 text-lg font-medium tracking-tight sm:text-heading">{ask}</h2>
      <ul className="mt-3 grid grid-cols-4 gap-1.5 sm:gap-2">
        {HOME.hub.tiles.map(({ label, service }) => (
          <li key={service}>
            <Link
              to={`/quote?service=${service}`}
              className="flex h-16 flex-col items-center justify-center gap-1.5 rounded-control bg-mist text-xs font-medium transition-colors hover:bg-ink hover:text-white sm:h-20 sm:text-sm"
            >
              <ServiceIcon slug={service} className="size-5 sm:size-6" />
              {label}
            </Link>
          </li>
        ))}
      </ul>
      <p className="mt-2 px-1.5 text-sm text-slate-600 sm:mt-3">
        {unsure}{' '}
        <Link to={secondary.to} className="inline-block py-1 font-medium text-ink underline underline-offset-4">
          {secondary.label}
        </Link>
      </p>
    </div>
  );
}

/** A pause button and one bar for each photo. The bar of the current photo fills up. */
function SceneControls({ current, playing, paused, onPause, onSelect, onDone }) {
  const { scenes, pause, play, show } = HOME.hero;
  return (
    <div className="flex items-center gap-1">
      <button
        type="button"
        onClick={onPause}
        aria-label={paused ? play : pause}
        className="mr-1 grid size-10 shrink-0 place-items-center rounded-full border border-white/50 transition-colors hover:bg-white hover:text-ink"
      >
        {paused ? <Play aria-hidden="true" className="size-4" /> : <Pause aria-hidden="true" className="size-4" />}
      </button>
      {scenes.map(({ word }, index) => (
        <button
          key={word}
          type="button"
          aria-label={`${show} ${word}`}
          aria-current={index === current || undefined}
          onClick={() => onSelect(index)}
          className="grid h-10 w-6 place-items-center sm:w-8"
        >
          <span className="h-1 w-full overflow-hidden rounded-full bg-white/45">
            {index === current && (
              <span
                className={clsx('block size-full origin-left rounded-full bg-mint', playing && 'animate-fill')}
                onAnimationEnd={onDone}
              />
            )}
          </span>
        </button>
      ))}
    </div>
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
  const { title, lead, intro, licence, scenes } = HOME.hero;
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
        className="absolute inset-0 -z-10 bg-[linear-gradient(to_bottom,rgba(8,29,51,0.45),rgba(8,29,51,0.05)_35%,rgba(8,29,51,0.25)_50%,rgba(8,29,51,0.78)_80%,rgba(8,29,51,0.85))] lg:bg-[radial-gradient(ellipse_50%_55%_at_10%_12%,rgba(8,29,51,0.6),rgba(8,29,51,0)),linear-gradient(to_bottom,rgba(8,29,51,0.45),rgba(8,29,51,0.05)_35%,rgba(8,29,51,0.25)_50%,rgba(8,29,51,0.78)_80%,rgba(8,29,51,0.85))]"
      />

      <motion.div
        style={textStyle}
        inert={away ? '' : undefined}
        className="relative flex h-full flex-col justify-end px-4 pb-4 sm:px-6 lg:pb-6"
      >
        {!reduced && (
          <motion.div {...enter(0.7)} className="mb-1 lg:order-last lg:absolute lg:bottom-6 lg:right-6 lg:mb-0">
            <SceneControls
              current={current}
              playing={playing}
              paused={paused}
              onPause={() => setPaused(!paused)}
              onSelect={setCurrent}
              onDone={() => setCurrent((current + 1) % scenes.length)}
            />
          </motion.div>
        )}
        <h1 className="lg:order-last">
          <span className="sr-only">{title}</span>
          <span aria-hidden="true">
            <span className="block overflow-hidden pb-[0.16em] text-title font-medium lg:pb-3">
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

        <motion.div
          {...enter(0.45)}
          className="mt-1 max-w-[24rem] lg:absolute lg:left-6 lg:top-28 lg:mt-0 [@media(max-height:700px)]:max-lg:hidden"
        >
          <p className="lg:text-lead">{intro}</p>
          <p className="mt-3 hidden text-sm text-white/85 lg:block">{licence}</p>
        </motion.div>

        <motion.div {...enter(0.6)} className="mt-4 lg:absolute lg:right-6 lg:top-28 lg:mt-0 lg:w-[27rem]">
          <QuickQuote />
        </motion.div>
      </motion.div>
    </motion.div>
  );
});

export default Hero;

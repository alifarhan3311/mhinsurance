import { useLayoutEffect, useRef, useState } from 'react';
import { useMotionValue, useMotionValueEvent, useScroll, useTransform } from 'framer-motion';
import clsx from 'clsx';
import { useMotion } from '../../hooks/useMotion.js';
import { useHeader, useHeaderOverPhoto } from '../../store/header.js';
import { Panel } from '../ui/index.js';
import { shieldAround, shieldPath } from '../ui/shield.js';
import CoverageHub, { Bundle, Hub, HubIntro } from './CoverageHub.jsx';
import Hero from './Hero.jsx';

// Where each part happens, as a share of the scroll through this section.
const TEXT_GOES = [0.02, 0.12];
const CLOSE = [0.03, 0.36];
const OPEN_HUB = 0.33;
const RISE = [0.66, 0.78];

const share = (value, [from, to]) => Math.min(1, Math.max(0, (value - from) / (to - from)));
const mix = (from, to, amount) => from + (to - from) * amount;

/**
 * The opening of the home page. While it stays on screen, the photo closes into a
 * shield, the services spread out around it, then they fold away for the closing message.
 * Reduced motion: the three parts are shown one after the other, without movement.
 */
export default function ShieldStory() {
  const { reduced } = useMotion();
  return reduced ? <StillStory /> : <Story />;
}

function StillStory() {
  const ref = useRef(null);
  useHeaderOverPhoto(ref);
  return (
    <>
      <Hero ref={ref} />
      <CoverageHub />
    </>
  );
}

function Story() {
  const track = useRef(null);
  const stage = useRef(null);
  const hub = useRef(null);
  const slot = useRef(null);
  const [part, setPart] = useState('hero');
  const layout = useMotionValue(null);
  const { scrollYProgress } = useScroll({ target: track, offset: ['start start', 'end end'] });

  // The shield moves between the places that the hub and the message keep free for it.
  useLayoutEffect(() => {
    const measure = () => {
      const box = stage.current.getBoundingClientRect();
      const place = (element) => {
        const rect = element.getBoundingClientRect();
        return {
          x: rect.left - box.left + rect.width / 2,
          y: rect.top - box.top + rect.height / 2,
          size: rect.width,
        };
      };
      layout.set({
        width: box.width,
        height: box.height,
        start: shieldAround(box.width, box.height),
        hub: place(hub.current),
        slot: place(slot.current),
      });
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(stage.current);
    return () => observer.disconnect();
  }, [layout]);

  const shield = useTransform([scrollYProgress, layout], ([progress, sizes]) => {
    const closed = share(progress, CLOSE);
    if (!sizes || closed === 0) return null;
    const { start, hub: middle, slot: top } = sizes;
    const size = start.size * (middle.size / start.size) ** closed;
    const moved = (start.size - size) / (start.size - middle.size);
    const rise = share(progress, RISE) ** 0.8;
    return {
      x: mix(mix(start.x, middle.x, moved), top.x, rise),
      y: mix(mix(start.y, middle.y, moved), top.y, rise),
      size: mix(size, top.size, rise),
      closed,
      rise,
    };
  });
  const clipPath = useTransform(shield, (value) =>
    value ? `path("${shieldPath(value.x, value.y, value.size)}")` : 'none',
  );
  // The photo shrinks with the shield, so its subject stays in view.
  const photo = useTransform([shield, layout], ([value, sizes]) => {
    if (!value) return 'none';
    const { width, height } = sizes;
    const scale = Math.min(1, 1.35 * Math.max(value.size / width, (1.1 * value.size) / height));
    // Follows the shield only as fast as the photo gets smaller, so no edge shows.
    const follow = (1 - scale) / (1 - Math.min(0.9, (1.5 * sizes.hub.size) / height));
    const x = (value.x - width / 2) * Math.min(1, follow);
    const y = (value.y - height / 2) * Math.min(1, follow) - 0.05 * height * scale * (1 - scale);
    return `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) scale(${scale.toFixed(4)})`;
  });
  // Written as functions on purpose: Framer Motion hands plain ranges to the browser's own
  // scroll timeline, which starts this fade too early.
  const textOpacity = useTransform(scrollYProgress, (value) => 1 - share(value, TEXT_GOES));
  const textY = useTransform(scrollYProgress, (value) => `${-3 * share(value, TEXT_GOES)}rem`);

  useMotionValueEvent(scrollYProgress, 'change', (progress) => {
    const next = progress > RISE[0] ? 'message' : progress > OPEN_HUB ? 'hub' : 'hero';
    setPart(next);
  });
  // The header turns dark once the photo no longer reaches it.
  useMotionValueEvent(shield, 'change', (value) => {
    const overPhoto = !value || value.size > layout.get().width * 1.25;
    if (useHeader.getState().overPhoto !== overPhoto) useHeader.setState({ overPhoto });
  });
  useLayoutEffect(() => {
    useHeader.setState({ overPhoto: window.scrollY < window.innerHeight / 2 });
    return () => useHeader.setState({ overPhoto: false });
  }, []);

  return (
    <section ref={track} className="relative h-[380svh]">
      <div className="sticky top-0 h-svh min-h-[36rem]">
        <Panel
          as="div"
          className="!absolute inset-x-0 bottom-[calc(7.5rem-theme(spacing.frame))] top-header md:bottom-frame"
        >
          <div
            inert={part === 'hub' ? undefined : ''}
            className={clsx(
              'absolute inset-0 flex flex-col items-center justify-center gap-6 px-gutter transition-opacity duration-500',
              part !== 'hub' && 'opacity-0',
            )}
          >
            <HubIntro className="max-w-sm text-center lg:absolute lg:bottom-12 lg:left-12 lg:max-w-[17rem] lg:text-left xl:max-w-sm [&_h2]:text-3xl xl:[&_h2]:text-5xl [&_p]:hidden lg:[&_p]:block" />
            <div className="lg:translate-x-32 xl:translate-x-0">
              <Hub open={part === 'hub'} shieldRef={hub} />
            </div>
          </div>
          <div
            inert={part === 'message' ? undefined : ''}
            className="absolute inset-0 grid place-content-center px-gutter"
          >
            <Bundle active={part === 'message'} shieldRef={slot} />
          </div>
        </Panel>
        <Hero
          ref={stage}
          style={{ clipPath }}
          photoStyle={{ transform: photo }}
          textStyle={{ opacity: textOpacity, y: textY }}
          away={part !== 'hero'}
          className="!absolute inset-x-0 top-0"
        />
      </div>
    </section>
  );
}

import { useEffect, useRef } from 'react';
import clsx from 'clsx';
import { useMediaQuery } from '../../hooks/useMediaQuery.js';
import { useMotion } from '../../hooks/useMotion.js';
import Photo from '../ui/Photo.jsx';

/**
 * A photo that moves up 12% of its height while it crosses the screen.
 * Props: everything <Photo> takes, plus `className` for the frame, which needs a set size.
 * Reduced motion or under 1024px: a still photo, and GSAP is never downloaded.
 */
export default function ParallaxImage({ className, ...photo }) {
  const { reduced } = useMotion();
  const isDesktop = useMediaQuery('(min-width: 1024px)');
  const active = isDesktop && !reduced;
  const frameRef = useRef(null);
  const imageRef = useRef(null);

  useEffect(() => {
    if (!active) return undefined;
    let cancelled = false;
    let context;
    Promise.all([import('gsap'), import('gsap/ScrollTrigger')]).then(
      ([{ gsap }, { ScrollTrigger }]) => {
        if (cancelled) return;
        gsap.registerPlugin(ScrollTrigger);
        context = gsap.context(() => {
          gsap.to(imageRef.current, {
            yPercent: -12,
            ease: 'none',
            scrollTrigger: {
              trigger: frameRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          });
        });
      },
    );
    return () => {
      cancelled = true;
      context?.revert();
    };
  }, [active]);

  return (
    <div ref={frameRef} className={clsx('overflow-hidden', className)}>
      {/* Extra height gives the photo room to move without showing an edge. */}
      <div ref={imageRef} className={active ? 'h-[114%]' : 'h-full'}>
        <Photo {...photo} className="size-full" />
      </div>
    </div>
  );
}

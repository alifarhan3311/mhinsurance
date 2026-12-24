import { useEffect, useRef, useState } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useMotion } from '../../hooks/useMotion.js';

const HALF = 0.3; // seconds to cover the page, then the same again to reveal it
const EASE = [0.65, 0, 0.35, 1];

const curtain = {
  covering: { y: ['100%', '0%'], transition: { duration: HALF, ease: EASE } },
  open: { y: '-100%', transition: { duration: HALF, ease: EASE } },
};

/**
 * Wipes a curtain across the screen when the page changes.
 * `children` is a function that receives the location to render. It stays on the old
 * page until the curtain has covered the screen.
 */
export default function PageTransition({ children }) {
  const location = useLocation();
  const navigationType = useNavigationType();
  const { reduced, scrollTo } = useMotion();
  const [shown, setShown] = useState(location);
  const scrollPositions = useRef(new Map());
  const previous = useRef(location);
  const covering = !reduced && location.pathname !== shown.pathname;

  // The curtain delays the new page, so the browser would restore scroll too early.
  useEffect(() => {
    window.history.scrollRestoration = 'manual';
    return () => {
      window.history.scrollRestoration = 'auto';
    };
  }, []);

  useEffect(() => {
    if (location === previous.current) return undefined;
    scrollPositions.current.set(previous.current.key, window.scrollY);
    previous.current = location;
    return undefined;
  }, [location]);

  useEffect(() => {
    if (location === shown) return undefined;
    const timer = setTimeout(() => setShown(location), covering ? HALF * 1000 : 0);
    return () => clearTimeout(timer);
  }, [location, shown, covering]);

  const rendered = useRef(shown);
  useEffect(() => {
    const isFirst = rendered.current === shown;
    const samePage = rendered.current.pathname === shown.pathname;
    rendered.current = shown;

    const anchor = shown.hash && document.getElementById(decodeURIComponent(shown.hash.slice(1)));
    const saved = navigationType === 'POP' ? scrollPositions.current.get(shown.key) : undefined;

    if (saved !== undefined) scrollTo(saved);
    else if (anchor) scrollTo(anchor);
    else if (!isFirst && !samePage) scrollTo(0);

    // Move focus so keyboard and screen-reader users start at the new page.
    if (!isFirst && !samePage) document.getElementById('main')?.focus({ preventScroll: true });
    // Only a newly shown location should move the page.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [shown]);

  return (
    <>
      {children(shown)}
      {!reduced && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-50 bg-ink"
          initial={{ y: '-100%' }}
          animate={covering ? 'covering' : 'open'}
          variants={curtain}
        />
      )}
    </>
  );
}

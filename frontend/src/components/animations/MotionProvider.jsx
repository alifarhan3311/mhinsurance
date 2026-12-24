import { useEffect, useMemo, useRef } from 'react';
import { MotionConfig } from 'framer-motion';
import Lenis from 'lenis';
import { MotionContext } from '../../hooks/useMotion.js';
import { useMediaQuery } from '../../hooks/useMediaQuery.js';

export default function MotionProvider({ children }) {
  const reduced = useMediaQuery('(prefers-reduced-motion: reduce)');
  const lenisRef = useRef(null);

  useEffect(() => {
    if (reduced) return undefined;
    const lenis = new Lenis({ autoRaf: true });
    lenisRef.current = lenis;
    return () => {
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [reduced]);

  const value = useMemo(
    () => ({
      reduced,
      scrollTo(target) {
        if (lenisRef.current) {
          // The new page may have a different height, so measure before jumping.
          lenisRef.current.resize();
          lenisRef.current.scrollTo(target, { immediate: true, force: true });
        } else if (typeof target === 'number') {
          window.scrollTo(0, target);
        } else {
          target.scrollIntoView();
        }
      },
      lockScroll() {
        lenisRef.current?.stop();
        document.documentElement.style.overflow = 'hidden';
        return () => {
          document.documentElement.style.overflow = '';
          lenisRef.current?.start();
        };
      },
    }),
    [reduced],
  );

  return (
    <MotionContext.Provider value={value}>
      <MotionConfig reducedMotion={reduced ? 'always' : 'never'}>{children}</MotionConfig>
    </MotionContext.Provider>
  );
}

import { useEffect, useRef } from 'react';
import { animate, useInView } from 'framer-motion';
import { useMotion } from '../../hooks/useMotion.js';
import { IN_VIEW, REVEAL } from './easing.js';

/**
 * Counts from zero to `value` the first time it is seen.
 * Reduced motion: shows the final number.
 */
export default function CounterUp({ value, className }) {
  const { reduced } = useMotion();
  const ref = useRef(null);
  const inView = useInView(ref, IN_VIEW);

  useEffect(() => {
    if (reduced || !inView) return undefined;
    const controls = animate(0, value, {
      duration: 1.1,
      ease: REVEAL,
      onUpdate: (latest) => {
        if (ref.current) ref.current.textContent = Math.round(latest);
      },
    });
    return () => controls.stop();
  }, [inView, reduced, value]);

  return (
    <span className={className}>
      <span className="sr-only">{value}</span>
      <span ref={ref} aria-hidden="true" className="tabular-nums">
        {value}
      </span>
    </span>
  );
}

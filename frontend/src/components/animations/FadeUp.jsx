import { motion } from 'framer-motion';
import { useMotion } from '../../hooks/useMotion.js';
import { IN_VIEW, REVEAL } from './easing.js';

/**
 * Fades content in while it rises 32px, once, when it enters the screen.
 * Props: `as` (tag name), `delay` (seconds).
 * Reduced motion: content is shown in place.
 */
export default function FadeUp({ as = 'div', delay = 0, ...props }) {
  const { reduced } = useMotion();
  const Tag = motion[as];
  return (
    <Tag
      initial={reduced ? false : { y: 32, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={IN_VIEW}
      transition={reduced ? { duration: 0.01 } : { duration: 0.7, ease: REVEAL, delay }}
      {...props}
    />
  );
}

import { motion } from 'framer-motion';
import { useMotion } from '../../hooks/useMotion.js';
import { IN_VIEW, REVEAL } from './easing.js';

const item = {
  hidden: { y: 32, opacity: 0 },
  shown: { y: 0, opacity: 1, transition: { duration: 0.6, ease: REVEAL } },
};

/**
 * Reveals its <StaggerItem> children 0.06s apart when the group enters the screen.
 * Props: `as` (tag name) on both.
 * Reduced motion: items are shown in place.
 */
export function StaggerGrid({ as = 'ul', ...props }) {
  const { reduced } = useMotion();
  const Tag = motion[as];
  return (
    <Tag
      initial={reduced ? false : 'hidden'}
      whileInView="shown"
      viewport={IN_VIEW}
      transition={{ staggerChildren: reduced ? 0 : 0.06 }}
      {...props}
    />
  );
}

export function StaggerItem({ as = 'li', ...props }) {
  const Tag = motion[as];
  return <Tag variants={item} {...props} />;
}

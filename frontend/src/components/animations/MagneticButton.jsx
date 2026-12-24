import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useMediaQuery } from '../../hooks/useMediaQuery.js';
import { useMotion } from '../../hooks/useMotion.js';

const PULL = 0.25;
const SPRING = { stiffness: 220, damping: 18, mass: 0.4 };

/**
 * Lets the button inside lean toward the cursor.
 * Reduced motion, touch screens or under 1024px: the button stays still.
 */
export default function MagneticButton({ children, className = 'inline-block' }) {
  const { reduced } = useMotion();
  const hasMouse = useMediaQuery('(min-width: 1024px) and (pointer: fine)');
  const x = useSpring(useMotionValue(0), SPRING);
  const y = useSpring(useMotionValue(0), SPRING);

  if (reduced || !hasMouse) return <div className={className}>{children}</div>;

  const onPointerMove = (event) => {
    const box = event.currentTarget.getBoundingClientRect();
    x.set((event.clientX - box.left - box.width / 2) * PULL);
    y.set((event.clientY - box.top - box.height / 2) * PULL);
  };
  const onPointerLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <div className={className} onPointerMove={onPointerMove} onPointerLeave={onPointerLeave}>
      <motion.div style={{ x, y }}>{children}</motion.div>
    </div>
  );
}

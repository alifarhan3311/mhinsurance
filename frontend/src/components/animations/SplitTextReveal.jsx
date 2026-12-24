import { useLayoutEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { useMotion } from '../../hooks/useMotion.js';
import { IN_VIEW, REVEAL } from './easing.js';

const LINE_STAGGER = 0.08;

/**
 * Reveals a heading line by line from behind a mask.
 * Props: `children` (plain text), `as` (tag), `delay` (seconds).
 * Reduced motion: renders plain text.
 */
export default function SplitTextReveal({ as: Tag = 'h2', children, delay = 0, ...props }) {
  const { reduced } = useMotion();
  const ref = useRef(null);
  const inView = useInView(ref, IN_VIEW);
  const [lines, setLines] = useState(null);

  // Lines depend on the rendered width, so read them from the layout.
  useLayoutEffect(() => {
    if (reduced) return;
    const tops = [];
    const result = [...ref.current.children].map((word) => {
      if (!tops.includes(word.offsetTop)) tops.push(word.offsetTop);
      return tops.indexOf(word.offsetTop);
    });
    setLines(result);
  }, [children, reduced]);

  if (reduced) {
    return (
      <Tag ref={ref} {...props}>
        {children}
      </Tag>
    );
  }

  const words = children.split(' ');
  return (
    <Tag ref={ref} {...props}>
      {words.map((word, index) => [
        <span
          // The padding keeps descenders and overhanging letters inside the mask.
          key={index}
          className="-mx-[0.08em] -mb-[0.16em] inline-block overflow-hidden px-[0.08em] pb-[0.16em] align-bottom"
        >
          <motion.span
            className="inline-block"
            initial={{ y: '120%' }}
            animate={inView && lines ? { y: 0 } : undefined}
            transition={{
              duration: 0.8,
              ease: REVEAL,
              delay: delay + (lines?.[index] ?? 0) * LINE_STAGGER,
            }}
          >
            {word}
          </motion.span>
        </span>,
        index < words.length - 1 ? ' ' : null,
      ])}
    </Tag>
  );
}

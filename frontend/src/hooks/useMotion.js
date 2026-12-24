import { createContext, useContext } from 'react';

export const MotionContext = createContext(null);

/**
 * reduced: true when the visitor asked their device for less motion.
 * scrollTo(target): jumps to a position or element, through Lenis when it is running.
 * lockScroll(): stops page scrolling (for overlays) and returns a function that restores it.
 */
export function useMotion() {
  const value = useContext(MotionContext);
  if (!value) throw new Error('useMotion must be used inside <MotionProvider>');
  return value;
}

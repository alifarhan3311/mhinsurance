import { useLayoutEffect } from 'react';
import { create } from 'zustand';

/** Whether a dark photo sits behind the header, so its links must be white. */
export const useHeader = create(() => ({ overPhoto: false }));

/** Call in a page-top photo section. `ref` points at the section. */
export function useHeaderOverPhoto(ref) {
  useLayoutEffect(() => {
    const set = (overPhoto) => useHeader.setState({ overPhoto });
    set(ref.current.getBoundingClientRect().bottom > 80);
    // Watches a thin band just below the header.
    const observer = new IntersectionObserver(([entry]) => set(entry.isIntersecting), {
      rootMargin: '-80px 0px -85% 0px',
    });
    observer.observe(ref.current);
    return () => {
      observer.disconnect();
      set(false);
    };
  }, [ref]);
}

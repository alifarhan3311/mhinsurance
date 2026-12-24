import { Suspense, useEffect, useRef, useState } from 'react';

/**
 * Holds back a lazily loaded section until the reader is within about a screen
 * of it. The fallback keeps the space, so the page does not move.
 */
export default function LoadWhenNear({ fallback, children }) {
  const ref = useRef(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    if (near) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setNear(true),
      { rootMargin: '1000px 0px' },
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [near]);

  if (!near) return <div ref={ref}>{fallback}</div>;
  return <Suspense fallback={fallback}>{children}</Suspense>;
}

import { useEffect, useRef, useState } from 'react';
import clsx from 'clsx';

/**
 * Keeps `aside` in place while numbered steps scroll past, and marks the step being read.
 * Props: `aside` (node), `steps` (list of `{ title, body }`).
 * Pinning uses CSS `position: sticky`, so it stays smooth and needs no reduced-motion fallback.
 */
export default function PinnedSteps({ aside, steps }) {
  const [active, setActive] = useState(0);
  const listRef = useRef(null);

  useEffect(() => {
    const items = [...listRef.current.children];
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries.find(({ isIntersecting }) => isIntersecting);
        if (entry) setActive(items.indexOf(entry.target));
      },
      { rootMargin: '-45% 0px -45% 0px' },
    );
    items.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="grid gap-12 lg:grid-cols-[5fr_7fr] lg:gap-20">
      <div className="lg:sticky lg:top-32 lg:self-start">{aside}</div>
      <ol ref={listRef}>
        {steps.map((step, index) => (
          <li
            key={step.title}
            className={clsx(
              'grid grid-cols-[3.5rem_1fr] border-t py-10 transition-colors duration-500 sm:grid-cols-[7rem_1fr] lg:min-h-72 lg:py-12',
              active === index ? 'border-brand' : 'border-ink/15',
            )}
          >
            <span
              aria-hidden="true"
              className={clsx(
                'font-display text-title tabular-nums transition-colors duration-500',
                active === index ? 'text-brand' : 'text-slate-600',
              )}
            >
              {index + 1}
            </span>
            <div>
              <h3 className="text-heading">{step.title}</h3>
              <p className="mt-3 max-w-[48ch] text-slate-600">{step.body}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

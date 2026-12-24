import { useState } from 'react';
import clsx from 'clsx';
import { Pause, Play } from 'lucide-react';
import { useMotion } from '../../hooks/useMotion.js';

/**
 * Scrolls a row of logos without end. It pauses on hover and has a pause button.
 * Props: `items` (list with `id`), `renderItem`, `pauseLabel`, `playLabel`.
 * Reduced motion: a still, wrapped row.
 */
export default function MarqueeCarriers({ items, renderItem, pauseLabel, playLabel }) {
  const { reduced } = useMotion();
  const [paused, setPaused] = useState(false);

  if (reduced) {
    return (
      <ul className="flex flex-wrap gap-4 px-gutter">
        {items.map((item) => (
          <li key={item.id}>{renderItem(item)}</li>
        ))}
      </ul>
    );
  }

  return (
    <div className="flex items-center">
      <div className="group min-w-0 flex-1 overflow-hidden">
        <div
          className={clsx(
            'flex w-max animate-marquee group-hover:[animation-play-state:paused]',
            paused && '[animation-play-state:paused]',
          )}
        >
          {[0, 1].map((copy) => (
            <ul key={copy} aria-hidden={copy === 1} className="flex shrink-0 gap-4 pr-4">
              {/* Repeated so one copy is always wider than the screen. */}
              {[...items, ...items].map((item, index) => (
                <li key={index} aria-hidden={index >= items.length}>
                  {renderItem(item)}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
      <button
        type="button"
        onClick={() => setPaused(!paused)}
        aria-label={paused ? playLabel : pauseLabel}
        className="mx-4 grid size-11 shrink-0 place-items-center rounded-full border border-ink/30 hover:border-ink"
      >
        {paused ? (
          <Play aria-hidden="true" className="size-4" />
        ) : (
          <Pause aria-hidden="true" className="size-4" />
        )}
      </button>
    </div>
  );
}

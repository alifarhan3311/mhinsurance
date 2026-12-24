import { ArrowLeft, ArrowRight } from 'lucide-react';

const arrow =
  'grid size-12 place-items-center rounded-full border border-ink/30 transition-colors hover:border-ink hover:bg-ink hover:text-white';

/** Previous and next buttons for useSlider. `onMove` gets -1 or 1. */
export default function SliderArrows({ previous, next, onMove }) {
  return (
    <div className="flex gap-2">
      <button type="button" aria-label={previous} onClick={() => onMove(-1)} className={arrow}>
        <ArrowLeft aria-hidden="true" className="size-5" />
      </button>
      <button type="button" aria-label={next} onClick={() => onMove(1)} className={arrow}>
        <ArrowRight aria-hidden="true" className="size-5" />
      </button>
    </div>
  );
}

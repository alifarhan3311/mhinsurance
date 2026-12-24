import {
  PLACEHOLDER_TESTIMONIALS,
  PLACEHOLDER_TESTIMONIAL_LABEL,
  TODO_REPLACE,
} from '../../content/_placeholders.js';
import { HOME } from '../../content/home.js';
import { useMotion } from '../../hooks/useMotion.js';
import { useSlider } from '../../hooks/useSlider.js';
import { Badge, Container, PlaceholderRibbon, SectionHeading, SliderArrows } from '../ui/index.js';

/** Needs at least three testimonials to fill the row on wide screens. */
export default function Testimonials() {
  const { title, previous, next } = HOME.testimonials;
  const { reduced } = useMotion();
  const { ref, move } = useSlider({ disabled: reduced });

  return (
    <section className="overflow-clip py-section">
      <Container>
        <PlaceholderRibbon />
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading title={title} />
          {!reduced && <SliderArrows previous={previous} next={next} onMove={move} />}
        </div>
      </Container>
      <ul
        ref={ref}
        className={
          reduced
            ? 'mx-auto mt-12 grid max-w-container gap-4 px-gutter lg:grid-cols-3'
            : 'ml-[calc(50%-var(--slide)/2)] mt-12 flex touch-pan-y select-none [--slide:min(88vw,52rem)] 2xl:[--slide:44vw]'
        }
      >
        {PLACEHOLDER_TESTIMONIALS.map(({ id, quote, name, detail }) => (
          <li key={id} className={reduced ? undefined : 'w-[--slide] shrink-0 px-1.5'}>
            <figure className="flex h-full flex-col rounded-panel bg-bone p-8 lg:p-12">
              {TODO_REPLACE && <Badge className="mb-6 self-start">{PLACEHOLDER_TESTIMONIAL_LABEL}</Badge>}
              <blockquote className="text-2xl font-medium leading-snug lg:text-3xl">{quote}</blockquote>
              <figcaption className="mt-auto pt-8 text-stone-600">
                <span className="font-medium text-ink">{name}</span>
                <br />
                {detail}
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  );
}

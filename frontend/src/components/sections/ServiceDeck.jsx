import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { HOME } from '../../content/home.js';
import { SERVICE_DETAILS } from '../../content/serviceDetails.js';
import { SERVICES } from '../../content/services.js';
import { useMotion } from '../../hooks/useMotion.js';
import { useSlider } from '../../hooks/useSlider.js';
import { Button, Container, Photo, SectionHeading, ServiceIcon, SliderArrows } from '../ui/index.js';

/** Lays the cards out like a hand of cards: the further from the middle, the more they turn. */
const fan = (slides) => {
  slides.forEach(({ element, offset }) => {
    element.firstElementChild.style.transform = `translateY(${(offset * offset * 1.15).toFixed(3)}rem) rotate(${(offset * 5).toFixed(2)}deg)`;
    element.style.zIndex = 10 - Math.round(Math.abs(offset));
  });
};

/** Every service as a photo card in a fan that can be dragged round without end. */
export default function ServiceDeck() {
  const { title, intro, previous, next } = HOME.deck;
  const { all } = HOME.hub;
  const { reduced } = useMotion();
  const { ref, move, show } = useSlider({ disabled: reduced, onUpdate: fan });

  return (
    <section className="overflow-clip py-section">
      <Container className="flex flex-wrap items-end justify-between gap-8">
        <SectionHeading title={title} intro={intro} />
        <div className="flex items-center gap-2">
          {!reduced && <SliderArrows previous={previous} next={next} onMove={move} />}
          <Button to={all.to} variant="secondary" className="min-h-12">
            {all.label}
          </Button>
        </div>
      </Container>
      <ul
        ref={ref}
        className={
          reduced
            ? 'mt-14 flex gap-4 overflow-x-auto px-gutter pb-4'
            : 'ml-[calc(50%-var(--card)/2)] mt-14 flex touch-pan-y select-none pb-16 [--card:min(74vw,20.5rem)] lg:mt-20 lg:pb-24'
        }
      >
        {SERVICES.map(({ slug, name, oneLiner }, index) => (
          <li key={slug} className={reduced ? 'w-72 shrink-0' : 'relative w-[--card] shrink-0 px-1.5'}>
            <div className="origin-bottom">
              <Link
                to={`/services/${slug}`}
                onFocus={(event) => event.currentTarget.matches(':focus-visible') && show(index)}
                className="on-ink group relative isolate flex h-[25rem] flex-col justify-between overflow-hidden rounded-panel bg-ink p-6 text-white lg:h-[28rem]"
              >
                <Photo
                  name={SERVICE_DETAILS[slug].photo}
                  alt=""
                  sizes="60vw"
                  className="absolute inset-0 -z-20 transition-transform duration-700 ease-reveal group-hover:scale-105"
                />
                <span
                  aria-hidden="true"
                  className="absolute inset-0 -z-10 bg-[linear-gradient(to_bottom,rgba(20,18,14,0.35),rgba(20,18,14,0.05)_35%,rgba(20,18,14,0.88)_78%)]"
                />
                <span className="flex items-center justify-between">
                  <span className="grid size-11 place-items-center rounded-full bg-white text-ink">
                    <ServiceIcon slug={slug} className="size-5" />
                  </span>
                  <span className="grid size-11 place-items-center rounded-full bg-amber text-ink">
                    <ArrowUpRight
                      aria-hidden="true"
                      className="size-5 transition-transform duration-300 ease-reveal group-hover:rotate-45"
                    />
                  </span>
                </span>
                <span>
                  <span className="block text-3xl font-medium leading-none tracking-tighter">{name}</span>
                  <span className="mt-3 block text-sm text-white/90">{oneLiner}</span>
                </span>
              </Link>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

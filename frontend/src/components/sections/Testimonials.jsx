import { useState } from 'react';
import { A11y, Navigation } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import 'swiper/css';
import {
  PLACEHOLDER_TESTIMONIALS,
  PLACEHOLDER_TESTIMONIAL_LABEL,
  TODO_REPLACE,
} from '../../content/_placeholders.js';
import { HOME } from '../../content/home.js';
import { useMotion } from '../../hooks/useMotion.js';
import { Badge, Container, PlaceholderRibbon, SectionHeading } from '../ui/index.js';

const arrow =
  'grid size-12 place-items-center rounded-full border border-ink/30 hover:border-ink disabled:opacity-40';

export default function Testimonials() {
  const { title, previous, next } = HOME.testimonials;
  const { reduced } = useMotion();
  const [swiper, setSwiper] = useState(null);

  return (
    <section className="border-t border-ink/10 py-section">
      <Container>
        <PlaceholderRibbon />
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading title={title} />
          <div className="flex gap-2">
            <button
              type="button"
              aria-label={previous}
              onClick={() => swiper.slidePrev()}
              className={arrow}
            >
              <ArrowLeft aria-hidden="true" className="size-5" />
            </button>
            <button
              type="button"
              aria-label={next}
              onClick={() => swiper.slideNext()}
              className={arrow}
            >
              <ArrowRight aria-hidden="true" className="size-5" />
            </button>
          </div>
        </div>
        <Swiper
          modules={[A11y, Navigation]}
          onSwiper={setSwiper}
          rewind
          speed={reduced ? 0 : 500}
          spaceBetween={24}
          slidesPerView={1}
          breakpoints={{ 1024: { slidesPerView: 1.6 } }}
          className="mt-12"
        >
          {PLACEHOLDER_TESTIMONIALS.map(({ id, quote, name, detail }) => (
            <SwiperSlide key={id} className="!h-auto">
              <figure className="flex h-full flex-col rounded-panel border border-ink/10 bg-white p-8 lg:p-12">
                {TODO_REPLACE && <Badge className="mb-6 self-start">{PLACEHOLDER_TESTIMONIAL_LABEL}</Badge>}
                <blockquote className="font-display text-2xl leading-snug lg:text-3xl">
                  {quote}
                </blockquote>
                <figcaption className="mt-auto pt-8 text-slate-600">
                  <span className="font-medium text-ink">{name}</span>
                  <br />
                  {detail}
                </figcaption>
              </figure>
            </SwiperSlide>
          ))}
        </Swiper>
      </Container>
    </section>
  );
}

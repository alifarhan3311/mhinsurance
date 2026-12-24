import clsx from 'clsx';
import { HOME } from '../../content/home.js';
import { ParallaxImage, StaggerGrid, StaggerItem } from '../animations/index.js';
import { Container, SectionHeading } from '../ui/index.js';

// Uneven widths and offsets keep the four points from reading as a plain card grid.
const PLACEMENT = [
  'lg:col-span-7 lg:pr-16',
  'lg:col-span-5 lg:mt-20',
  'lg:col-span-5',
  'lg:col-span-7 lg:mt-20 lg:pl-16',
];

export default function WhyUs() {
  const { title, pillars, photo } = HOME.why;
  return (
    <section className="bg-cream-100 py-section">
      <Container>
        <div className="grid items-end gap-10 lg:grid-cols-[1fr_1.4fr]">
          <SectionHeading title={title} />
          <ParallaxImage
            name={photo}
            sizes="(min-width: 1024px) 55vw, calc(100vw - 2.5rem)"
            className="aspect-[16/9] rounded-panel"
          />
        </div>
        <StaggerGrid className="mt-16 grid gap-x-8 gap-y-12 lg:mt-20 lg:grid-cols-12">
          {pillars.map((pillar, index) => (
            <StaggerItem key={pillar.title} className={clsx(PLACEMENT[index])}>
              <h3 className="border-t border-ink/25 pt-6 text-heading lg:text-3xl">
                {pillar.title}
              </h3>
              <p className="mt-3 max-w-[48ch] text-slate-600">{pillar.body}</p>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </Container>
    </section>
  );
}

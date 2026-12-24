import clsx from 'clsx';
import { HOME } from '../../content/home.js';
import { ParallaxImage, StaggerGrid, StaggerItem } from '../animations/index.js';
import { Container, SectionHeading } from '../ui/index.js';

// The wide and dark tiles keep the four points from reading as a plain card grid.
const TILES = [
  'bg-bone lg:col-span-7',
  'bg-ink text-white lg:col-span-5',
  'bg-amber lg:col-span-4',
  'bg-bone lg:col-span-4',
];

export default function WhyUs() {
  const { title, pillars, photo } = HOME.why;
  return (
    <Container as="section" className="py-section">
      <SectionHeading title={title} align="center" />
      <StaggerGrid className="mt-14 grid gap-3 lg:grid-cols-12">
        {pillars.map((pillar, index) => (
          <StaggerItem
            key={pillar.title}
            className={clsx('flex min-h-72 flex-col rounded-panel p-7 lg:min-h-[22rem] lg:p-10', TILES[index])}
          >
            <h3 className={clsx('max-w-[16ch] font-medium', index < 2 ? 'text-title' : 'text-heading lg:text-3xl')}>
              {pillar.title}
            </h3>
            <p className={clsx('mt-auto max-w-[44ch] pt-8', index === 1 ? 'text-white/85' : index !== 2 && 'text-stone-600')}>
              {pillar.body}
            </p>
          </StaggerItem>
        ))}
        <StaggerItem className="min-h-72 lg:col-span-4">
          <ParallaxImage
            name={photo}
            sizes="(min-width: 1024px) 30vw, calc(100vw - 2.5rem)"
            className="h-72 rounded-panel lg:h-full"
          />
        </StaggerItem>
      </StaggerGrid>
    </Container>
  );
}

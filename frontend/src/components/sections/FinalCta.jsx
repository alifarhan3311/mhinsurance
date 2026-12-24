import { lazy } from 'react';
import { HERO_IMAGES } from '../../content/heroImages.js';
import { HOME } from '../../content/home.js';
import { FadeUp, SplitTextReveal } from '../animations/index.js';
import { PhoneLinks } from '../layout/ContactDetails.jsx';
import { Button, Container, LoadWhenNear, Panel } from '../ui/index.js';

// Loaded separately because it brings in the form and validation libraries.
const CallbackForm = lazy(() => import('../forms/CallbackForm.jsx'));

export default function FinalCta() {
  const { title, intro, image } = HOME.finalCta;
  const { secondary } = HOME.hero;
  const { wide, blur } = HERO_IMAGES[image];
  return (
    <Panel tone="photo" className="mb-frame">
      <picture
        aria-hidden="true"
        className="absolute inset-0 -z-20 bg-cover"
        style={{ backgroundImage: `url(${blur})` }}
      >
        <source type="image/avif" srcSet={wide.avif} sizes="100vw" />
        <img src={wide.webp} alt="" loading="lazy" className="size-full object-cover" />
      </picture>
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-ink/55" />
      <Container className="grid gap-14 py-section lg:grid-cols-[7fr_5fr] lg:gap-20">
        <div className="flex flex-col">
          <SplitTextReveal className="max-w-[12ch] text-display">{title}</SplitTextReveal>
          <p className="mt-6 max-w-[44ch] text-lead">{intro}</p>
          <Button to={secondary.to} variant="outline" size="lg" className="mt-8 self-start">
            {secondary.label}
          </Button>
          <PhoneLinks className="mt-8 text-2xl font-medium tracking-tight lg:mt-auto lg:pt-8 lg:text-4xl" />
        </div>
        <FadeUp className="off-ink rounded-panel bg-white p-6 text-ink sm:p-9">
          <LoadWhenNear fallback={<div className="min-h-[30rem]" />}>
            <CallbackForm />
          </LoadWhenNear>
        </FadeUp>
      </Container>
    </Panel>
  );
}

import { lazy } from 'react';
import { HOME } from '../../content/home.js';
import { FadeUp, SplitTextReveal } from '../animations/index.js';
import { PhoneLinks } from '../layout/ContactDetails.jsx';
import { Container, LoadWhenNear } from '../ui/index.js';

// Loaded separately because it brings in the form and validation libraries.
const CallbackForm = lazy(() => import('../forms/CallbackForm.jsx'));

export default function FinalCta() {
  const { title, intro } = HOME.finalCta;
  return (
    <section className="on-ink bg-ink py-section text-cream">
      <Container className="grid gap-14 lg:grid-cols-[7fr_5fr] lg:gap-20">
        <div>
          <SplitTextReveal className="max-w-[13ch] text-display text-white">{title}</SplitTextReveal>
          <p className="mt-8 max-w-[44ch] text-lead text-cream/85">{intro}</p>
          <PhoneLinks className="mt-8 font-display text-3xl lg:text-4xl" />
        </div>
        <FadeUp className="off-ink self-end rounded-panel bg-cream p-6 sm:p-9">
          <LoadWhenNear fallback={<div className="min-h-[30rem]" />}>
            <CallbackForm />
          </LoadWhenNear>
        </FadeUp>
      </Container>
    </section>
  );
}

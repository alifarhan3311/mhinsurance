import { HOME } from '../../content/home.js';
import { FadeUp, MagneticButton, ParallaxImage, SplitTextReveal } from '../animations/index.js';
import { OfficeHours, PhoneLinks } from '../layout/ContactDetails.jsx';
import { Button, Container } from '../ui/index.js';

export default function Hero() {
  const { eyebrow, title, intro, primary, secondary, callUs, photo } = HOME.hero;
  return (
    <Container
      as="section"
      className="grid gap-12 pb-20 pt-8 lg:min-h-[calc(100svh-5rem)] lg:grid-cols-[7fr_5fr] lg:gap-10 lg:pb-12 lg:pt-4"
    >
      <div className="self-center">
        <p className="font-medium text-brand-600">{eyebrow}</p>
        <SplitTextReveal as="h1" className="mt-6 max-w-[13ch] text-display">
          {title}
        </SplitTextReveal>
        <FadeUp as="p" delay={0.25} className="mt-8 max-w-[46ch] text-lead text-slate-600">
          {intro}
        </FadeUp>
        <FadeUp delay={0.35} className="mt-10 flex flex-wrap gap-3">
          <MagneticButton>
            <Button to={primary.to} size="lg">
              {primary.label}
            </Button>
          </MagneticButton>
          <MagneticButton>
            <Button to={secondary.to} size="lg" variant="secondary">
              {secondary.label}
            </Button>
          </MagneticButton>
        </FadeUp>
      </div>

      <div className="relative lg:-mr-gutter">
        <ParallaxImage
          name={photo}
          priority
          sizes="(min-width: 1024px) 42vw, calc(100vw - 2.5rem)"
          className="aspect-[4/5] rounded-panel lg:aspect-auto lg:h-full lg:min-h-[36rem] lg:rounded-r-none"
        />
        <div className="absolute inset-x-4 bottom-4 rounded-card border border-white/50 bg-cream/85 p-5 backdrop-blur-md sm:right-auto sm:w-80 lg:bottom-10 xl:-left-16">
          <p className="font-display text-xl">{callUs}</p>
          <PhoneLinks className="mt-2" />
          <OfficeHours className="mt-3 border-t border-ink/15 pt-3 text-sm" />
        </div>
      </div>
    </Container>
  );
}

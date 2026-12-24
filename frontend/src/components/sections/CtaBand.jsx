import { HOME } from '../../content/home.js';
import { FadeUp, MagneticButton, SplitTextReveal } from '../animations/index.js';
import { Button, Container } from '../ui/index.js';

/** Closing call to action for inner pages. */
export default function CtaBand({ title, intro, quoteTo = HOME.hero.primary.to }) {
  const { primary, secondary } = HOME.hero;
  return (
    <section className="bg-brand-50 py-20 lg:py-28">
      <Container className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <SplitTextReveal className="max-w-[18ch] text-title">{title}</SplitTextReveal>
          <p className="mt-4 max-w-[52ch] text-lead text-slate-600">{intro}</p>
        </div>
        <FadeUp className="flex shrink-0 flex-wrap gap-3">
          <MagneticButton>
            <Button to={quoteTo} size="lg">
              {primary.label}
            </Button>
          </MagneticButton>
          <MagneticButton>
            <Button to={secondary.to} size="lg" variant="secondary">
              {secondary.label}
            </Button>
          </MagneticButton>
        </FadeUp>
      </Container>
    </section>
  );
}

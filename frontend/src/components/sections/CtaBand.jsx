import { HOME } from '../../content/home.js';
import { FadeUp, MagneticButton, SplitTextReveal } from '../animations/index.js';
import { Button, Container, Panel } from '../ui/index.js';

/** Closing call to action for inner pages. */
export default function CtaBand({ title, intro, quoteTo = HOME.hero.primary.to }) {
  const { primary, secondary } = HOME.hero;
  return (
    <Panel className="mb-frame">
      <Container className="flex flex-col gap-10 py-16 lg:flex-row lg:items-end lg:justify-between lg:py-24">
        <div>
          <SplitTextReveal className="max-w-[16ch] text-display">{title}</SplitTextReveal>
          <p className="mt-6 max-w-[52ch] text-lead text-slate-600">{intro}</p>
        </div>
        <FadeUp className="flex shrink-0 flex-wrap gap-3">
          <MagneticButton>
            <Button to={quoteTo} size="lg" variant="accent" arrow>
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
    </Panel>
  );
}

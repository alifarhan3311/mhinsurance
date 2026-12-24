import { HOME } from '../../content/home.js';
import { FadeUp, MagneticButton, SplitTextReveal } from '../animations/index.js';
import { Button, Container, Panel } from '../ui/index.js';

/** Closing call to action for inner pages. */
export default function CtaBand({ title, intro, quoteTo = HOME.hero.primary.to }) {
  const { primary, secondary } = HOME.hero;
  return (
    <Panel className="mb-frame">
      <Container className="flex flex-col items-center py-20 text-center lg:py-32">
        <SplitTextReveal className="max-w-[18ch] text-display">{title}</SplitTextReveal>
        <p className="mt-6 max-w-[52ch] text-lead text-stone-600">{intro}</p>
        <FadeUp className="mt-10 flex flex-wrap justify-center gap-3">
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

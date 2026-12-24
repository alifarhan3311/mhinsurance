import {
  CounterUp,
  FadeUp,
  MagneticButton,
  MarqueeCarriers,
  ParallaxImage,
  PinnedSteps,
  SplitTextReveal,
  StaggerGrid,
  StaggerItem,
} from '../../components/animations/index.js';
import { Button, Card, Container } from '../../components/ui/index.js';
import { HOME } from '../../content/home.js';
import { useMotion } from '../../hooks/useMotion.js';
import { Seo } from '../../lib/seo.jsx';

function Demo({ name, children }) {
  return (
    <section className="border-t border-ink/15 py-24">
      <Container>
        <h2 className="mb-10 text-heading">{name}</h2>
      </Container>
      {children}
    </section>
  );
}

export default function MotionPage() {
  const { reduced } = useMotion();
  return (
    <>
      <Seo title="Motion" noindex />
      <Container className="py-20">
        <h1 className="text-display">Motion</h1>
        <p className="mt-4 text-lead">Reduced motion is {reduced ? 'on' : 'off'}.</p>
      </Container>
      <Demo name="SplitTextReveal">
        <Container>
          <SplitTextReveal as="p" className="font-display text-display">
            {HOME.hero.title}
          </SplitTextReveal>
        </Container>
      </Demo>
      <Demo name="FadeUp">
        <Container>
          <FadeUp as="p" className="text-lead">
            {HOME.hero.intro}
          </FadeUp>
        </Container>
      </Demo>
      <Demo name="StaggerGrid">
        <Container>
          <StaggerGrid className="grid gap-4 sm:grid-cols-3">
            {[1, 2, 3, 4, 5, 6].map((number) => (
              <StaggerItem key={number}>
                <Card>{number}</Card>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </Container>
      </Demo>
      <Demo name="ParallaxImage">
        <Container>
          <ParallaxImage name="family-park" className="h-[32rem] rounded-panel" />
        </Container>
      </Demo>
      <Demo name="PinnedSteps">
        <Container>
          <PinnedSteps
            aside={<p className="text-title">{HOME.how.title}</p>}
            steps={HOME.how.steps}
          />
        </Container>
      </Demo>
      <Demo name="CounterUp">
        <Container>
          <CounterUp value={11} className="font-display text-display" />
        </Container>
      </Demo>
      <Demo name="MagneticButton">
        <Container>
          <MagneticButton>
            <Button size="lg">{HOME.hero.primary.label}</Button>
          </MagneticButton>
        </Container>
      </Demo>
      <Demo name="MarqueeCarriers">
        <MarqueeCarriers
          items={HOME.how.steps.map(({ title }) => ({ id: title }))}
          renderItem={({ id }) => <Card>{id}</Card>}
          pauseLabel={HOME.carriers.pause}
          playLabel={HOME.carriers.play}
        />
      </Demo>
    </>
  );
}

import { HOME } from '../../content/home.js';
import { PinnedSteps } from '../animations/index.js';
import { Container, SectionHeading } from '../ui/index.js';

export default function HowItWorks() {
  const { title, intro, steps } = HOME.how;
  return (
    <Container as="section" className="py-section">
      <PinnedSteps aside={<SectionHeading title={title} intro={intro} />} steps={steps} />
    </Container>
  );
}

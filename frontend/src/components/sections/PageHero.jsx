import { Container, SectionHeading } from '../ui/index.js';

/** Opening heading for inner pages. */
export default function PageHero({ title, intro, children }) {
  return (
    <Container className="pb-14 pt-14 lg:pb-20 lg:pt-24">
      <SectionHeading as="h1" size="display" title={title} intro={intro} className="lg:max-w-5xl" />
      {children}
    </Container>
  );
}

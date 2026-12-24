import { Container, Panel, SectionHeading } from '../ui/index.js';

const withStop = (text) => (/[.?!]$/.test(text) ? text : `${text}.`);

/** Opening heading for inner pages. */
export default function PageHero({ title, intro, children }) {
  return (
    <Panel as="div" className="mb-14 mt-frame lg:mb-24">
      <Container className="flex min-h-[26rem] flex-col items-center justify-center pb-16 pt-36 text-center lg:min-h-[34rem] lg:pb-24 lg:pt-44">
        <SectionHeading as="h1" size="display" align="center" title={withStop(title)} intro={intro} />
        {children}
      </Container>
    </Panel>
  );
}

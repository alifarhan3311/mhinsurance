import { PLACEHOLDER_CARRIERS } from '../../content/_placeholders.js';
import { HOME } from '../../content/home.js';
import { MarqueeCarriers } from '../animations/index.js';
import { Container, PlaceholderRibbon } from '../ui/index.js';

// Neutral box where a carrier logo will go once its file is supplied.
const PlaceholderLogo = ({ name }) => (
  <div className="grid h-16 w-44 place-items-center rounded-control border border-dashed border-slate-600/50 text-sm text-slate-600">
    {name}
  </div>
);

export default function TrustStrip() {
  const { title, pause, play } = HOME.carriers;
  return (
    <section className="border-y border-ink/10 py-10">
      <Container>
        <PlaceholderRibbon />
        <h2 className="mb-6 font-sans text-lg font-medium">{title}</h2>
      </Container>
      <MarqueeCarriers
        items={PLACEHOLDER_CARRIERS}
        renderItem={PlaceholderLogo}
        pauseLabel={pause}
        playLabel={play}
      />
    </section>
  );
}

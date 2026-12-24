import { PLACEHOLDER_TEAM, SHOW_TEAM } from '../../content/_placeholders.js';
import { ABOUT } from '../../content/about.js';
import { Card, Container, PlaceholderRibbon, SectionHeading } from '../ui/index.js';

/** Hidden until SHOW_TEAM is true in content/_placeholders.js. */
export default function TeamSection() {
  if (!SHOW_TEAM) return null;
  return (
    <Container as="section" className="pb-section">
      <PlaceholderRibbon />
      <SectionHeading title={ABOUT.teamTitle} />
      <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {PLACEHOLDER_TEAM.map(({ id, name, role, bio, photo }) => (
          <Card as="li" key={id}>
            {photo && (
              <img src={photo} alt="" className="mb-5 aspect-square w-full rounded-card object-cover" />
            )}
            <h3 className="text-heading">{name}</h3>
            <p className="text-brand-600">{role}</p>
            <p className="mt-3 text-slate-600">{bio}</p>
          </Card>
        ))}
      </ul>
    </Container>
  );
}

import { Seo } from '../lib/seo.jsx';
import { UI } from '../content/ui.js';
import { Button, Card, Container } from '../components/ui/index.js';
import { EmailLink, OfficeHours, PhoneLinks } from '../components/layout/ContactDetails.jsx';

/** Heading, intro and contact card. Each page replaces this as its own phase is built. */
export default function BasicPage({ title, heading, intro, actions, noindex }) {
  return (
    <>
      <Seo title={title} description={intro} noindex={noindex} />
      <Container className="grid gap-14 pb-section pt-[clamp(3.5rem,8vw,7.5rem)] lg:grid-cols-[1fr_22rem] lg:items-end lg:gap-20">
        <div>
          <h1 className="max-w-[14ch] text-display">{heading}</h1>
          <p className="mt-8 max-w-[52ch] text-lead text-slate-600">{intro}</p>
          {actions && (
            <div className="mt-10 flex flex-wrap gap-3">
              {actions.map(({ label, to, variant }) => (
                <Button key={to} to={to} variant={variant} size="lg">
                  {label}
                </Button>
              ))}
            </div>
          )}
        </div>
        <Card as="aside" aria-labelledby="talk-to-us">
          <h2 id="talk-to-us" className="text-heading">
            {UI.talkToUs}
          </h2>
          <PhoneLinks className="mt-4" />
          <EmailLink className="inline-block py-1" />
          <OfficeHours className="mt-5 border-t border-ink/10 pt-5 text-sm text-slate-600" />
        </Card>
      </Container>
    </>
  );
}

import { Link } from 'react-router-dom';
import { COMPANY } from '../../config/company.js';
import { LEGAL_LINKS, QUICK_LINKS } from '../../config/nav.js';
import { SERVICES } from '../../content/services.js';
import { DISCLAIMER, UI } from '../../content/ui.js';
import { Container } from '../ui/index.js';
import { AddressLink, EmailLink, OfficeHours, PhoneLinks } from './ContactDetails.jsx';

function LinkList({ links }) {
  return (
    <ul>
      {links.map(({ label, to }) => (
        <li key={to}>
          <Link to={to} className="inline-block py-1 underline-offset-4 hover:underline">
            {label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

function Column({ title, children }) {
  return (
    <div>
      <h2 className="mb-4 text-xl text-white">{title}</h2>
      {children}
    </div>
  );
}

const serviceLinks = SERVICES.map(({ name, slug }) => ({ label: name, to: `/services/${slug}` }));

export default function Footer() {
  return (
    <footer className="on-ink bg-ink text-cream/85">
      <Container className="pb-10 pt-20 lg:pt-28">
        <p className="max-w-[22ch] font-display text-title text-white">{COMPANY.tagline}</p>

        <div className="mt-16 grid gap-12 sm:grid-cols-2 lg:mt-24 lg:grid-cols-[1.3fr_1.2fr_0.7fr_1.3fr]">
          <Column title={COMPANY.name}>
            <AddressLink />
            <h3 className="mb-2 mt-6 font-sans font-medium text-white">{UI.officeHours}</h3>
            <OfficeHours className="max-w-xs" />
          </Column>
          <Column title={UI.services}>
            <LinkList links={serviceLinks} />
          </Column>
          <Column title={UI.quickLinks}>
            <LinkList links={QUICK_LINKS} />
          </Column>
          <Column title={UI.contact}>
            <PhoneLinks />
            <EmailLink className="inline-block py-1" />
            <br />
            <a
              href={COMPANY.social.instagram}
              target="_blank"
              rel="noreferrer"
              className="inline-block py-1 underline-offset-4 hover:underline"
            >
              {UI.instagram}
              <span className="sr-only"> {UI.opensInNewTab}</span>
            </a>
          </Column>
        </div>

        <p className="mt-16 max-w-[95ch] text-sm leading-relaxed text-cream/70">{DISCLAIMER}</p>

        <div className="mt-8 flex flex-wrap justify-between gap-x-8 gap-y-3 border-t border-cream/15 pt-6 text-sm">
          <p>
            © {new Date().getFullYear()} {COMPANY.name}
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {LEGAL_LINKS.map(({ label, to }) => (
              <li key={to}>
                <Link to={to} className="underline-offset-4 hover:underline">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </footer>
  );
}

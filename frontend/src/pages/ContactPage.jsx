import BookingForm from '../components/forms/BookingForm.jsx';
import ContactForm from '../components/forms/ContactForm.jsx';
import {
  AddressLink,
  EmailLink,
  InstagramLink,
  OfficeHours,
  PhoneLinks,
} from '../components/layout/ContactDetails.jsx';
import OfficeMap from '../components/sections/OfficeMap.jsx';
import PageHero from '../components/sections/PageHero.jsx';
import { Container, SectionHeading } from '../components/ui/index.js';
import { CONTACT } from '../content/contact.js';
import { BOOKING_FORM, CONTACT_FORM } from '../content/forms.js';
import { META } from '../content/pages.js';
import { agencyJsonLd } from '../lib/jsonLd.js';
import { Seo } from '../lib/seo.jsx';

function Detail({ title, children }) {
  return (
    <div className="border-t border-ink/15 py-5">
      <h3 className="mb-1.5 font-sans font-medium">{title}</h3>
      {children}
    </div>
  );
}

export default function ContactPage() {
  return (
    <>
      <Seo {...META.contact} jsonLd={[agencyJsonLd()]} />
      <PageHero title={CONTACT.title} intro={CONTACT.intro} />

      <Container className="grid gap-16 pb-section lg:grid-cols-[7fr_5fr] lg:gap-24">
        <section>
          <h2 className="mb-8 text-title">{CONTACT_FORM.title}</h2>
          <ContactForm />
        </section>
        <section>
          <h2 className="mb-8 text-title">{CONTACT.infoTitle}</h2>
          <Detail title={CONTACT.phone}>
            <PhoneLinks />
          </Detail>
          <Detail title={CONTACT.email}>
            <EmailLink />
          </Detail>
          <Detail title={CONTACT.office}>
            <AddressLink />
          </Detail>
          <Detail title={CONTACT.hours}>
            <OfficeHours />
            <p className="mt-3 text-sm text-slate-600">{CONTACT.outsideHours}</p>
          </Detail>
          <Detail title={CONTACT.social}>
            <InstagramLink />
          </Detail>
        </section>
      </Container>

      <section id="book" className="bg-brand-50 py-section">
        <Container className="grid gap-12 lg:grid-cols-[5fr_7fr] lg:gap-20">
          <SectionHeading title={BOOKING_FORM.title} intro={BOOKING_FORM.intro} />
          <BookingForm />
        </Container>
      </section>

      <Container className="py-section">
        <OfficeMap />
      </Container>
    </>
  );
}

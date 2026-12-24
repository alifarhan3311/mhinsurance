import { useParams } from 'react-router-dom';
import { Check } from 'lucide-react';
import { FadeUp, SplitTextReveal, StaggerGrid, StaggerItem } from '../components/animations/index.js';
import Breadcrumb from '../components/layout/Breadcrumb.jsx';
import { EmailLink, OfficeHours, PhoneLinks } from '../components/layout/ContactDetails.jsx';
import CtaBand from '../components/sections/CtaBand.jsx';
import { Accordion, Button, Card, Container, Photo, ServiceCard } from '../components/ui/index.js';
import { SERVICE_DETAILS, SERVICE_PAGE } from '../content/serviceDetails.js';
import { PARTNER_DISCLOSURE, getService } from '../content/services.js';
import { breadcrumbJsonLd, faqJsonLd } from '../lib/jsonLd.js';
import { Seo } from '../lib/seo.jsx';
import NotFoundPage from './NotFoundPage.jsx';

export default function ServicePage() {
  const { slug } = useParams();
  const service = getService(slug);
  if (!service) return <NotFoundPage />;

  const { photo, related, faqs } = SERVICE_DETAILS[slug];
  const quoteTo = `/quote?service=${slug}`;
  const trail = [
    [SERVICE_PAGE.breadcrumbHome, '/'],
    [SERVICE_PAGE.breadcrumbServices, '/services'],
    [service.name, `/services/${slug}`],
  ];

  return (
    <>
      <Seo
        title={`${service.name} in Ontario`}
        description={`${service.oneLiner} Advice from MH Insurance in Scarborough, Ontario.`}
        jsonLd={[breadcrumbJsonLd(trail), faqJsonLd(faqs)]}
      />
      <Container className="grid gap-10 pb-16 pt-8 lg:grid-cols-[7fr_5fr] lg:gap-16 lg:pb-24">
        <div className="self-center">
          <Breadcrumb trail={trail} />
          <SplitTextReveal as="h1" className="mt-8 text-display">
            {service.name}
          </SplitTextReveal>
          <p className="mt-6 max-w-[40ch] text-lead text-slate-600">{service.oneLiner}</p>
          <Button to={quoteTo} size="lg" className="mt-9">
            {SERVICE_PAGE.quoteCta}
          </Button>
        </div>
        <Photo
          name={photo}
          priority
          sizes="(min-width: 1024px) 42vw, calc(100vw - 2.5rem)"
          className="aspect-[4/3] overflow-hidden rounded-panel lg:aspect-[5/6] lg:max-h-[38rem] lg:w-full"
        />
      </Container>

      <Container className="grid gap-16 pb-section lg:grid-cols-[1fr_20rem] lg:gap-24">
        <div className="space-y-16 lg:space-y-24">
          <p className="max-w-[58ch] text-lead">{service.intro}</p>

          <section>
            <SplitTextReveal className="text-title">{SERVICE_PAGE.goodFor}</SplitTextReveal>
            <ul className="mt-6 flex flex-wrap gap-2.5">
              {service.goodFor.map((audience) => (
                <li key={audience} className="rounded-full bg-brand-50 px-5 py-2.5 text-brand-600">
                  {audience}
                </li>
              ))}
            </ul>
          </section>

          <section>
            <SplitTextReveal className="text-title">{SERVICE_PAGE.keyPoints}</SplitTextReveal>
            <StaggerGrid className="mt-6">
              {service.keyPoints.map((point) => (
                <StaggerItem
                  key={point}
                  className="flex items-start gap-4 border-t border-ink/15 py-5 text-lg last:border-b"
                >
                  <Check aria-hidden="true" className="mt-0.5 size-6 shrink-0 text-brand" />
                  {point}
                </StaggerItem>
              ))}
            </StaggerGrid>
          </section>

          <section>
            <SplitTextReveal className="text-title">{SERVICE_PAGE.related}</SplitTextReveal>
            <StaggerGrid className="mt-8 grid gap-4 sm:grid-cols-2">
              {related.map((item) => (
                <StaggerItem key={item.slug}>
                  <ServiceCard service={getService(item.slug)} body={item.reason} />
                </StaggerItem>
              ))}
            </StaggerGrid>
          </section>

          <section>
            <SplitTextReveal className="text-title">{SERVICE_PAGE.faqs}</SplitTextReveal>
            <Accordion
              className="mt-8"
              items={faqs.map(({ q, a }) => ({ id: q, title: q, content: a }))}
            />
          </section>

          {service.partnerDisclosure && (
            <p className="rounded-card bg-cream-100 p-6 text-sm text-slate-600">
              {PARTNER_DISCLOSURE}
            </p>
          )}
        </div>

        <FadeUp as="aside" className="lg:sticky lg:top-28 lg:self-start">
          <Card>
            <h2 className="text-heading">{SERVICE_PAGE.railTitle}</h2>
            <PhoneLinks className="mt-4" />
            <EmailLink className="inline-block py-1" />
            <OfficeHours className="mt-4 border-t border-ink/10 pt-4 text-sm text-slate-600" />
            <Button to={quoteTo} className="mt-6 w-full">
              {SERVICE_PAGE.quoteCta}
            </Button>
          </Card>
        </FadeUp>
      </Container>

      <CtaBand title={SERVICE_PAGE.bandTitle} intro={SERVICE_PAGE.bandIntro} quoteTo={quoteTo} />
    </>
  );
}

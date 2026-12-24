import { Link } from 'react-router-dom';
import { FadeUp, ParallaxImage } from '../components/animations/index.js';
import { AddressLink, OfficeHours, PhoneLinks } from '../components/layout/ContactDetails.jsx';
import CtaBand from '../components/sections/CtaBand.jsx';
import OfficeMap from '../components/sections/OfficeMap.jsx';
import PageHero from '../components/sections/PageHero.jsx';
import TeamSection from '../components/sections/TeamSection.jsx';
import { Container, SectionHeading } from '../components/ui/index.js';
import { ABOUT } from '../content/about.js';
import { META } from '../content/pages.js';
import { SERVICES } from '../content/services.js';
import { agencyJsonLd } from '../lib/jsonLd.js';
import { Seo } from '../lib/seo.jsx';

export default function AboutPage() {
  return (
    <>
      <Seo {...META.about} jsonLd={[agencyJsonLd()]} />
      <PageHero title={ABOUT.title} intro={ABOUT.mission} />
      <Container>
        <ParallaxImage
          name={ABOUT.photo}
          priority
          className="aspect-[4/3] rounded-panel lg:aspect-[21/9]"
        />
      </Container>

      <Container as="section" className="grid gap-16 py-section lg:grid-cols-[7fr_5fr] lg:gap-24">
        <div>
          <SectionHeading title={ABOUT.whoTitle} />
          <FadeUp className="mt-6 max-w-[60ch] space-y-5 text-lead text-slate-600">
            {ABOUT.who.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </FadeUp>
        </div>
        <FadeUp className="border-l-2 border-brand pl-6 lg:mt-24 lg:pl-8">
          <h2 className="text-heading">{ABOUT.networkTitle}</h2>
          <p className="mt-4 text-slate-600">{ABOUT.network}</p>
        </FadeUp>
      </Container>

      <section className="bg-cream-100 py-section">
        <Container className="grid gap-12 lg:grid-cols-[5fr_7fr] lg:gap-20">
          <ParallaxImage
            name={ABOUT.approachPhoto}
            sizes="(min-width: 1024px) 40vw, calc(100vw - 2.5rem)"
            className="aspect-[4/3] rounded-panel lg:aspect-[4/5]"
          />
          <div className="self-center">
            <SectionHeading title={ABOUT.approachTitle} />
            <ol className="mt-10">
              {ABOUT.approach.map(({ title, body }) => (
                <li key={title} className="border-t border-ink/20 py-6">
                  <h3 className="text-heading">{title}</h3>
                  <p className="mt-2 max-w-[52ch] text-slate-600">{body}</p>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </section>

      <Container as="section" className="grid gap-16 py-section lg:grid-cols-2 lg:gap-24">
        <div>
          <SectionHeading title={ABOUT.productsTitle} />
          <ul className="mt-8 font-display text-2xl leading-relaxed lg:text-3xl lg:leading-relaxed">
            {SERVICES.map(({ slug, name }) => (
              <li key={slug}>
                <Link
                  to={`/services/${slug}`}
                  className="underline-offset-4 hover:text-brand hover:underline"
                >
                  {name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <SectionHeading title={ABOUT.areaTitle} />
          <p className="mt-6 max-w-[52ch] text-lead text-slate-600">{ABOUT.area}</p>
        </div>
      </Container>

      <TeamSection />

      <Container as="section" className="grid gap-10 pb-section lg:grid-cols-[4fr_8fr] lg:gap-16">
        <div>
          <SectionHeading title={ABOUT.officeTitle} />
          <AddressLink className="mt-6 text-lead" />
          <PhoneLinks className="mt-4" />
          <OfficeHours className="mt-6 max-w-sm border-t border-ink/15 pt-6" />
        </div>
        <OfficeMap />
      </Container>

      <CtaBand title={ABOUT.ctaTitle} intro={ABOUT.ctaIntro} />
    </>
  );
}

import CtaBand from '../components/sections/CtaBand.jsx';
import PageHero from '../components/sections/PageHero.jsx';
import { Accordion, Container } from '../components/ui/index.js';
import { FAQ } from '../content/faq.js';
import { META } from '../content/pages.js';
import { faqJsonLd } from '../lib/jsonLd.js';
import { Seo } from '../lib/seo.jsx';

export default function FaqPage() {
  return (
    <>
      <Seo {...META.faq} jsonLd={[faqJsonLd(FAQ.groups.flatMap(({ items }) => items))]} />
      <PageHero title={FAQ.title} intro={FAQ.intro} photo="home-study" />
      <Container className="space-y-16 pb-section lg:space-y-24">
        {FAQ.groups.map(({ title, items }) => (
          <section key={title} className="grid gap-6 lg:grid-cols-[4fr_8fr] lg:gap-16">
            <h2 className="text-title lg:sticky lg:top-28 lg:self-start">{title}</h2>
            <Accordion items={items.map(({ q, a }) => ({ id: q, title: q, content: a }))} />
          </section>
        ))}
      </Container>
      <CtaBand title={FAQ.ctaTitle} intro={FAQ.ctaIntro} />
    </>
  );
}

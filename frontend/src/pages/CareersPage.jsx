import { FadeUp } from '../components/animations/index.js';
import CareerForm from '../components/forms/CareerForm.jsx';
import PageHero from '../components/sections/PageHero.jsx';
import { Container, Panel, Photo, SectionHeading } from '../components/ui/index.js';
import { CAREERS } from '../content/careers.js';
import { CAREER_FORM } from '../content/forms.js';
import { META } from '../content/pages.js';
import { Seo } from '../lib/seo.jsx';

function LineList({ items }) {
  return (
    <ul className="mt-6">
      {items.map((item) => (
        <li key={item} className="border-t border-ink/15 py-4 text-lg last:border-b">
          {item}
        </li>
      ))}
    </ul>
  );
}

export default function CareersPage() {
  return (
    <>
      <Seo {...META.careers} />
      <PageHero title={CAREERS.title} intro={CAREERS.intro} photo="laptop-help" />
      <Container className="grid gap-12 pb-section lg:grid-cols-2 lg:gap-20">
        <Photo
          name={CAREERS.photo}
          priority
          sizes="(min-width: 1024px) 45vw, calc(100vw - 2.5rem)"
          className="aspect-[4/3] self-start overflow-hidden rounded-panel"
        />
        <section>
          <SectionHeading title={CAREERS.roleTitle} />
          <LineList items={CAREERS.role} />
        </section>
      </Container>

      <Panel className="mb-frame">
        <Container className="py-section">
          <SectionHeading title={CAREERS.pathTitle} />
          <ol className="mt-12 grid gap-x-8 gap-y-10 md:grid-cols-2 xl:grid-cols-4">
            {CAREERS.path.map(({ title, body }, index) => (
              <li key={title} className="border-t border-ink/25 pt-5">
                <span aria-hidden="true" className="font-medium text-4xl text-ink">
                  {index + 1}
                </span>
                <h3 className="mt-4 text-heading">{title}</h3>
                <p className="mt-2 text-slate-600">{body}</p>
              </li>
            ))}
          </ol>
          <p className="mt-10 text-sm text-slate-600">{CAREERS.pathNote}</p>
        </Container>
      </Panel>

      <Container className="grid gap-16 py-section lg:grid-cols-2 lg:gap-24">
        <section>
          <SectionHeading title={CAREERS.trainingTitle} />
          <FadeUp as="p" className="mt-6 max-w-[52ch] text-lead text-slate-600">
            {CAREERS.training}
          </FadeUp>
        </section>
        <section>
          <SectionHeading title={CAREERS.lookForTitle} />
          <LineList items={CAREERS.lookFor} />
        </section>
      </Container>

      <Panel className="mb-frame">
        <Container className="grid gap-12 lg:grid-cols-[5fr_7fr] lg:gap-20 py-section">
          <SectionHeading title={CAREER_FORM.title} intro={CAREERS.note} />
          <CareerForm />
        </Container>
      </Panel>
    </>
  );
}

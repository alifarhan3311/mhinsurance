import PageHero from '../components/sections/PageHero.jsx';
import { Container } from '../components/ui/index.js';
import { LEGAL_REVIEW_PENDING } from '../content/_placeholders.js';
import { LEGAL_PAGES, LEGAL_REVIEW_NOTE } from '../content/legal.js';
import { META } from '../content/pages.js';
import { Seo } from '../lib/seo.jsx';

/** `page` is a key of LEGAL_PAGES: 'privacy', 'terms' or 'accessibility'. */
export default function LegalPage({ page }) {
  const { title, intro, sections } = LEGAL_PAGES[page];
  return (
    <>
      <Seo {...META[page]} />
      <PageHero title={title} intro={intro}>
        {LEGAL_REVIEW_PENDING && (
          <p className="mt-8 w-fit rounded-control border border-amber bg-amber/15 px-5 py-3">
            {LEGAL_REVIEW_NOTE}
          </p>
        )}
      </PageHero>
      <Container className="pb-section">
        {sections.map((section) => (
          <section
            key={section.title}
            className="grid gap-4 border-t border-ink/15 py-10 lg:grid-cols-[4fr_8fr] lg:gap-16"
          >
            <h2 className="text-heading">{section.title}</h2>
            <div className="max-w-[68ch] space-y-4 text-stone-600">
              {section.content.map((block) =>
                Array.isArray(block) ? (
                  <ul key={block[0]} className="list-disc space-y-2 pl-5">
                    {block.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                ) : (
                  <p key={block}>{block}</p>
                ),
              )}
            </div>
          </section>
        ))}
      </Container>
    </>
  );
}

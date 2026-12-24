import PageHero from '../components/sections/PageHero.jsx';
import { Button } from '../components/ui/index.js';
import { META, NOT_FOUND } from '../content/pages.js';
import { Seo } from '../lib/seo.jsx';

export default function NotFoundPage() {
  return (
    <>
      <Seo {...META.notFound} noindex />
      <PageHero title={NOT_FOUND.heading} intro={NOT_FOUND.intro}>
        <div className="mt-10 flex flex-wrap gap-3">
          {NOT_FOUND.actions.map(({ label, to, variant }) => (
            <Button key={to} to={to} variant={variant} size="lg">
              {label}
            </Button>
          ))}
        </div>
      </PageHero>
    </>
  );
}

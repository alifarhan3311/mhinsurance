import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import NewsletterForm from '../components/forms/NewsletterForm.jsx';
import PageHero from '../components/sections/PageHero.jsx';
import { ArticleCard, Button, Container, Input, Panel, Select } from '../components/ui/index.js';
import { NEWSLETTER_FORM } from '../content/forms.js';
import { META } from '../content/pages.js';
import { RESOURCES } from '../content/resources.js';
import { useRequest } from '../hooks/useRequest.js';
import { fetchArticles } from '../lib/api.js';
import { Seo } from '../lib/seo.jsx';

const SEARCH_DELAY = 300; // ms

export default function ResourcesPage() {
  // The filters live in the address, so a filtered list can be shared.
  const [params, setParams] = useSearchParams();
  const category = params.get('category') ?? '';
  const search = params.get('search') ?? '';
  const page = Number(params.get('page')) || 1;
  const [query, setQuery] = useState(search);

  const update = (changes) => {
    const next = { category, search, page: '', ...changes };
    setParams(Object.fromEntries(Object.entries(next).filter(([, value]) => value)), {
      replace: true,
      preventScrollReset: true,
    });
  };

  useEffect(() => {
    if (query === search) return undefined;
    const timer = setTimeout(() => update({ search: query }), SEARCH_DELAY);
    return () => clearTimeout(timer);
  });

  const { data, error, loading, reload } = useRequest(
    (signal) => fetchArticles({ category, search, page }, signal),
    `${category}|${search}|${page}`,
  );
  const isFiltered = Boolean(category || search);

  return (
    <>
      <Seo {...META.resources} />
      <PageHero title={META.resources.title} intro={META.resources.description} photo="paperwork" />
      <Container className="pb-section">
        <div className="grid gap-5 border-t border-ink/15 pt-8 sm:grid-cols-2 lg:max-w-3xl">
          <Input
            type="search"
            label={RESOURCES.searchLabel}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
          <Select
            label={RESOURCES.categoryLabel}
            placeholder={RESOURCES.allCategories}
            options={RESOURCES.categories.map((name) => ({ value: name, label: name }))}
            value={category}
            onChange={(event) => update({ category: event.target.value })}
          />
        </div>

        <div className="mt-12 min-h-80" aria-busy={loading}>
          {loading && !data && <p role="status">{RESOURCES.loading}</p>}
          {error && !loading && (
            <div role="alert">
              <p className="text-lg">{RESOURCES.loadFailed}</p>
              <Button variant="secondary" className="mt-4" onClick={reload}>
                {RESOURCES.retry}
              </Button>
            </div>
          )}
          {data?.items.length === 0 && (
            <p role="status" className="text-lg">
              {isFiltered ? RESOURCES.empty : RESOURCES.comingSoon}
            </p>
          )}
          {data?.items.length > 0 && (
            <ul className="grid gap-x-6 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
              {data.items.map((article) => (
                <li key={article.slug}>
                  <ArticleCard article={article} headingLevel="h2" />
                </li>
              ))}
            </ul>
          )}
          {data?.pages > 1 && (
            <div className="mt-14 flex items-center gap-4">
              <Button
                variant="secondary"
                disabled={page <= 1}
                onClick={() => update({ page: String(page - 1) })}
              >
                {RESOURCES.previous}
              </Button>
              <p>{RESOURCES.page(page, data.pages)}</p>
              <Button
                variant="secondary"
                disabled={page >= data.pages}
                onClick={() => update({ page: String(page + 1) })}
              >
                {RESOURCES.next}
              </Button>
            </div>
          )}
        </div>
      </Container>
      <Panel className="mb-frame">
        <Container className="py-20 lg:py-28 grid gap-10 lg:grid-cols-2 lg:gap-20">
          <h2 className="max-w-[14ch] text-title">{NEWSLETTER_FORM.title}</h2>
          <NewsletterForm />
        </Container>
      </Panel>
    </>
  );
}

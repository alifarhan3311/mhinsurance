import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import clsx from 'clsx';
import CtaBand from '../components/sections/CtaBand.jsx';
import PageHero from '../components/sections/PageHero.jsx';
import { Container, Input, ServiceCard } from '../components/ui/index.js';
import { META, SERVICES_PAGE } from '../content/pages.js';
import { SERVICES, SERVICE_CATEGORIES } from '../content/services.js';
import { Seo } from '../lib/seo.jsx';

const FILTERS = [{ id: 'all', name: SERVICES_PAGE.all }, ...SERVICE_CATEGORIES];

const matches = (service, query) =>
  [service.name, service.oneLiner, ...service.goodFor, ...service.keyPoints]
    .join(' ')
    .toLowerCase()
    .includes(query.trim().toLowerCase());

export default function ServicesPage() {
  const [category, setCategory] = useState('all');
  const [query, setQuery] = useState('');
  const results = SERVICES.filter(
    (service) => (category === 'all' || service.category === category) && matches(service, query),
  );

  return (
    <>
      <Seo {...META.services} />
      <PageHero title={SERVICES_PAGE.title} intro={SERVICES_PAGE.intro} photo="family-kitchen" />
      <Container className="pb-section">
        <div className="flex flex-col gap-6 border-t border-ink/15 pt-8 lg:flex-row lg:items-end lg:justify-between">
          <div
            role="group"
            aria-label={SERVICES_PAGE.filterLabel}
            className="flex flex-wrap gap-2"
          >
            {FILTERS.map(({ id, name }) => (
              <button
                key={id}
                type="button"
                aria-pressed={category === id}
                onClick={() => setCategory(id)}
                className={clsx(
                  'min-h-11 rounded-full border px-4 transition-colors',
                  category === id
                    ? 'border-ink bg-ink text-white'
                    : 'border-ink/30 hover:border-ink',
                )}
              >
                {name}
              </button>
            ))}
          </div>
          <Input
            type="search"
            label={SERVICES_PAGE.searchLabel}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            className="w-full lg:w-72"
          />
        </div>

        <p role="status" className="mt-8 text-slate-600">
          {results.length ? SERVICES_PAGE.count(results.length) : SERVICES_PAGE.empty}
        </p>
        <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout" initial={false}>
            {results.map((service) => (
              <motion.li
                key={service.slug}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3 }}
              >
                <ServiceCard
                  service={service}
                  headingLevel="h2"
                  linkLabel={SERVICES_PAGE.learnMore}
                />
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      </Container>
      <CtaBand title={SERVICES_PAGE.ctaTitle} intro={SERVICES_PAGE.ctaIntro} />
    </>
  );
}

import { useId, useRef, useState } from 'react';
import clsx from 'clsx';
import { HOME } from '../../content/home.js';
import { SERVICES } from '../../content/services.js';
import { StaggerGrid, StaggerItem } from '../animations/index.js';
import { Button, Container, SectionHeading, ServiceCard } from '../ui/index.js';

export default function ServicesTabs() {
  const { title, tabs, tabsLabel, all } = HOME.services;
  const [selected, setSelected] = useState(0);
  const tabRefs = useRef([]);
  const id = useId();

  const onKeyDown = (event) => {
    const moves = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };
    if (!(event.key in moves)) return;
    event.preventDefault();
    const next = (selected + moves[event.key] + tabs.length) % tabs.length;
    setSelected(next);
    tabRefs.current[next].focus();
  };

  return (
    <Container as="section" className="py-section">
      <SectionHeading title={title} />
      <div className="mt-14 grid gap-10 lg:grid-cols-[4fr_8fr] lg:gap-16">
        <div
          role="tablist"
          aria-label={tabsLabel}
          onKeyDown={onKeyDown}
          className="flex flex-wrap gap-x-6 gap-y-1 lg:flex-col lg:items-start"
        >
          {tabs.map((tab, index) => (
            <button
              key={tab.id}
              ref={(element) => {
                tabRefs.current[index] = element;
              }}
              type="button"
              role="tab"
              id={`${id}-tab-${index}`}
              aria-controls={`${id}-panel`}
              aria-selected={selected === index}
              tabIndex={selected === index ? 0 : -1}
              onClick={() => setSelected(index)}
              className={clsx(
                'border-b-2 py-1.5 text-left font-display text-2xl tracking-tight transition-colors lg:text-4xl',
                selected === index
                  ? 'border-brand text-ink'
                  : 'border-transparent text-slate-600 hover:text-ink',
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div
          role="tabpanel"
          id={`${id}-panel`}
          aria-labelledby={`${id}-tab-${selected}`}
          className="lg:min-h-[34rem]"
        >
          <StaggerGrid key={selected} className="grid gap-4 sm:grid-cols-2">
            {SERVICES.filter(({ category }) => tabs[selected].categories.includes(category)).map(
              (service) => (
                <StaggerItem key={service.slug}>
                  <ServiceCard service={service} />
                </StaggerItem>
              ),
            )}
          </StaggerGrid>
          <Button to={all.to} variant="secondary" className="mt-8">
            {all.label}
          </Button>
        </div>
      </div>
    </Container>
  );
}

import { useState } from 'react';
import clsx from 'clsx';
import { HOME } from '../../content/home.js';
import { LIFE_STAGES } from '../../content/lifeStages.js';
import { getService } from '../../content/services.js';
import { StaggerGrid, StaggerItem } from '../animations/index.js';
import { Container, Panel, SectionHeading, ServiceCard } from '../ui/index.js';

export default function LifeStageSelector() {
  const { title, prefix, resultsTitle } = HOME.lifeStages;
  const [selected, setSelected] = useState(LIFE_STAGES[0]);

  return (
    <Panel>
      <Container className="py-section">
        <SectionHeading title={title} />
        <fieldset className="mt-10">
          <legend className="mb-4 text-lead">{prefix}</legend>
          <div className="flex flex-wrap gap-2.5">
            {LIFE_STAGES.map((stage) => (
              <label
                key={stage.id}
                className={clsx(
                  'cursor-pointer rounded-full border px-5 py-2.5 transition-colors',
                  'has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-4 has-[:focus-visible]:outline-ink',
                  selected === stage
                    ? 'border-ink bg-ink text-white'
                    : 'border-ink/30 bg-white hover:border-ink',
                )}
              >
                <input
                  type="radio"
                  name="life-stage"
                  checked={selected === stage}
                  onChange={() => setSelected(stage)}
                  className="sr-only"
                />
                {stage.label}
              </label>
            ))}
          </div>
        </fieldset>
        <div aria-live="polite" className="mt-12">
          <h3 className="text-heading">{resultsTitle}</h3>
          <StaggerGrid key={selected.id} className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {selected.services.map(({ slug, reason }) => (
              <StaggerItem key={slug}>
                <ServiceCard service={getService(slug)} body={reason} headingLevel="h4" />
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </Container>
    </Panel>
  );
}

import { useState } from 'react';
import clsx from 'clsx';
import { HOME } from '../../content/home.js';
import { LIFE_STAGES } from '../../content/lifeStages.js';
import { getService } from '../../content/services.js';
import { StaggerGrid, StaggerItem } from '../animations/index.js';
import { Container, Dot, Panel, SectionHeading, ServiceCard } from '../ui/index.js';

// Slightly turned, like papers put down on a desk. Hovering straightens them.
const TURNS = ['lg:-rotate-2', 'lg:translate-x-6 lg:rotate-[1.5deg]', 'lg:-translate-x-2 lg:-rotate-1'];

/** "I'm… buying a home": the answers are the design, and each one lays out its services. */
export default function LifeStageSelector() {
  const { title, prefix, resultsTitle } = HOME.lifeStages;
  const [selected, setSelected] = useState(LIFE_STAGES[0]);

  return (
    <Panel>
      <Container className="grid gap-14 py-section lg:grid-cols-[7fr_5fr] lg:gap-20">
        <div>
          <SectionHeading title={title} className="[&_h2]:text-heading" />
          <fieldset className="mt-8 lg:mt-12">
            <legend className="text-title font-medium">{prefix}</legend>
            {LIFE_STAGES.map((stage) => (
              <label
                key={stage.id}
                className={clsx(
                  'block w-fit cursor-pointer rounded-control py-1 text-title font-medium transition duration-500 ease-reveal',
                  'has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-4 has-[:focus-visible]:outline-ink',
                  selected === stage ? 'translate-x-3 text-ink lg:translate-x-8' : 'text-ink/60 hover:text-ink',
                )}
              >
                <input
                  type="radio"
                  name="life-stage"
                  checked={selected === stage}
                  onChange={() => setSelected(stage)}
                  className="sr-only"
                />
                {stage.label.charAt(0).toLowerCase() + stage.label.slice(1)}
                <span aria-hidden="true" className={clsx('transition-opacity', selected !== stage && 'opacity-0')}>
                  <Dot />
                </span>
              </label>
            ))}
          </fieldset>
        </div>
        <div aria-live="polite" className="lg:self-center">
          <h3 className="sr-only">{resultsTitle}</h3>
          <StaggerGrid key={selected.id} className="grid gap-3 lg:gap-0">
            {selected.services.map(({ slug, reason }, index) => (
              <StaggerItem key={slug}>
                <ServiceCard
                  service={getService(slug)}
                  body={reason}
                  headingLevel="h4"
                  className={clsx('hover:!translate-x-0 hover:!rotate-0', TURNS[index])}
                />
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </Container>
    </Panel>
  );
}

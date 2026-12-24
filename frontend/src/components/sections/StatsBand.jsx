import { HOME } from '../../content/home.js';
import { CounterUp } from '../animations/index.js';
import { Container } from '../ui/index.js';

export default function StatsBand() {
  const { title, items } = HOME.stats;
  return (
    <Container as="section" aria-label={title} className="py-20 lg:py-28">
      <dl className="flex flex-wrap items-end justify-between gap-x-10 gap-y-8">
        {items.map(({ number, text, label }) => (
          <div key={label} className="flex flex-col-reverse">
            <dt className="mt-1 text-slate-600">{label}</dt>
            <dd className="font-display text-4xl tracking-tight lg:text-5xl">
              {number ? <CounterUp value={number} /> : text}
            </dd>
          </div>
        ))}
      </dl>
    </Container>
  );
}

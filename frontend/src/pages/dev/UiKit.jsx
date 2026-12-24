import {
  Accordion,
  Badge,
  Button,
  Card,
  Checkbox,
  Container,
  Input,
  SectionHeading,
  Select,
} from '../../components/ui/index.js';
import { SERVICES } from '../../content/services.js';
import { Seo } from '../../lib/seo.jsx';

const SWATCHES = [
  ['ink', 'bg-ink'],
  ['ink-500', 'bg-ink-500'],
  ['brand', 'bg-brand'],
  ['brand-400', 'bg-brand-400'],
  ['brand-50', 'bg-brand-50'],
  ['gold', 'bg-gold'],
  ['cream-100', 'bg-cream-100'],
  ['slate-600', 'bg-slate-600'],
];

const serviceOptions = SERVICES.map(({ slug, name }) => ({ value: slug, label: name }));
const accordionItems = SERVICES.slice(0, 3).map(({ slug, name, intro }) => ({
  id: slug,
  title: name,
  content: intro,
}));

function Block({ title, children }) {
  return (
    <section className="grid gap-6 border-t border-ink/15 py-12 lg:grid-cols-[14rem_1fr]">
      <h2 className="text-heading">{title}</h2>
      <div>{children}</div>
    </section>
  );
}

export default function UiKit() {
  return (
    <Container className="py-20">
      <Seo title="UI kit" noindex />
      <h1 className="mb-16 text-display">UI kit</h1>

      <Block title="Colour">
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {SWATCHES.map(([name, className]) => (
            <li key={name} className="text-sm">
              <div className={`mb-2 h-20 rounded-card border border-ink/10 ${className}`} />
              {name}
            </li>
          ))}
        </ul>
      </Block>

      <Block title="Section heading">
        <SectionHeading
          eyebrow="Optional eyebrow"
          title="A plan, not just a policy"
          intro="Intro text sits below the title and stays under sixty characters a line."
        />
      </Block>

      <Block title="Button">
        <div className="flex flex-wrap items-center gap-3">
          <Button>Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="ghost">Ghost</Button>
          <Button size="lg">Large</Button>
          <Button disabled>Disabled</Button>
          <Button to="/quote" variant="secondary">
            Router link
          </Button>
          <span className="rounded-card bg-ink p-4">
            <Button variant="inverse">Inverse</Button>
          </span>
        </div>
      </Block>

      <Block title="Badge">
        <div className="flex flex-wrap gap-3">
          <Badge>Neutral</Badge>
          <Badge tone="brand">Brand</Badge>
          <Badge tone="gold">Gold</Badge>
        </div>
      </Block>

      <Block title="Card">
        <div className="grid gap-4 sm:grid-cols-2">
          {['white', 'cream', 'brand', 'ink'].map((tone) => (
            <Card key={tone} tone={tone}>
              <h3 className="text-heading">{tone}</h3>
              <p className="mt-2">Large radius, one-pixel border, no shadow.</p>
            </Card>
          ))}
        </div>
      </Block>

      <Block title="Form fields">
        <form className="grid max-w-xl gap-6" onSubmit={(event) => event.preventDefault()}>
          <Input label="First name" autoComplete="off" />
          <Input label="Phone" type="tel" hint="We only call about your enquiry." />
          <Input label="Email" type="email" error="Enter an email address, like name@example.com" />
          <Select label="Service" placeholder="Choose a service" options={serviceOptions} />
          <Checkbox label="I agree to be contacted about my enquiry." />
          <Checkbox label="Checkbox with an error" error="Tick this box to continue" />
        </form>
      </Block>

      <Block title="Accordion">
        <Accordion items={accordionItems} />
      </Block>
    </Container>
  );
}

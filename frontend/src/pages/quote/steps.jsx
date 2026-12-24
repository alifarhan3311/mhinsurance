import { Link } from 'react-router-dom';
import { CONSENT_TEXT, FORM, PROVINCES } from '../../content/forms.js';
import { QUOTE, getDetailFields } from '../../content/quote.js';
import { SERVICES } from '../../content/services.js';
import { ConsentField, Honeypot, fieldProps } from '../../components/forms/parts.jsx';
import { ChoiceGroup, Input, Select, ServiceIcon, Textarea } from '../../components/ui/index.js';

const { fields, steps, unsure } = QUOTE;
const toOptions = (labels) => labels.map((label) => ({ value: label, label }));
const serviceOptions = SERVICES.map(({ slug, name }) => ({
  value: slug,
  label: name,
  icon: <ServiceIcon slug={slug} className="ml-auto size-5 shrink-0 text-slate-600" />,
}));

function ServicesStep({ form }) {
  return (
    <>
      <ChoiceGroup
        type="checkbox"
        legend={steps.services.title}
        hideLegend
        options={serviceOptions}
        optionsClassName="sm:grid-cols-2"
        {...fieldProps(form)('services')}
      />
      <p className="mt-6">
        {unsure.text}{' '}
        <Link to={unsure.to} className="font-medium underline underline-offset-4">
          {unsure.label}
        </Link>
      </p>
    </>
  );
}

function AboutStep({ form }) {
  const field = fieldProps(form);
  return (
    <div className="grid gap-x-5 gap-y-6 sm:grid-cols-2">
      <Input label={FORM.labels.firstName} autoComplete="given-name" {...field('firstName')} />
      <Input label={FORM.labels.lastName} autoComplete="family-name" {...field('lastName')} />
      <Select
        label={fields.ageBracket.label}
        placeholder={FORM.placeholders.choose}
        options={toOptions(fields.ageBracket.options)}
        {...field('ageBracket')}
      />
      <Select
        label={fields.employmentStatus.label}
        placeholder={FORM.placeholders.choose}
        options={toOptions(fields.employmentStatus.options)}
        {...field('employmentStatus')}
      />
      <Input label={FORM.labels.city} autoComplete="address-level2" {...field('city')} />
      <Select
        label={FORM.labels.province}
        autoComplete="address-level1"
        options={PROVINCES}
        {...field('province')}
      />
      <ChoiceGroup
        legend={fields.smoker.label}
        options={[
          { value: 'yes', label: fields.smoker.yes },
          { value: 'no', label: fields.smoker.no },
        ]}
        className="sm:col-span-2"
        optionsClassName="grid-cols-2 sm:max-w-sm"
        {...field('smoker')}
      />
    </div>
  );
}

function DetailsStep({ form, answers }) {
  const field = fieldProps(form);
  return (
    <div className="grid gap-6 sm:grid-cols-2">
      {getDetailFields(answers.services).map(({ name, label, options }) => (
        <Select
          key={name}
          label={label}
          placeholder={FORM.placeholders.choose}
          options={toOptions(options)}
          {...field(name)}
        />
      ))}
    </div>
  );
}

function ContactStep({ form }) {
  const field = fieldProps(form);
  return (
    <div className="relative grid gap-x-5 gap-y-6 sm:grid-cols-2">
      <Input label={FORM.labels.email} type="email" autoComplete="email" {...field('email')} />
      <Input label={FORM.labels.phone} type="tel" autoComplete="tel" {...field('phone')} />
      <ChoiceGroup
        legend={fields.preferredContact.label}
        options={fields.preferredContact.options}
        className="sm:col-span-2"
        optionsClassName="sm:grid-cols-3"
        {...field('preferredContact')}
      />
      <Select
        label={fields.preferredTime.label}
        placeholder={FORM.placeholders.choose}
        options={toOptions(fields.preferredTime.options)}
        className="sm:col-span-2"
        {...field('preferredTime')}
      />
      <Textarea
        label={FORM.labels.optionalMessage}
        rows={4}
        className="sm:col-span-2"
        {...field('message')}
      />
      <ConsentField text={CONSENT_TEXT} className="sm:col-span-2" {...field('consent')} />
      <Honeypot {...form.register('website')} />
    </div>
  );
}

export const STEP_COMPONENTS = {
  services: ServicesStep,
  about: AboutStep,
  details: DetailsStep,
  contact: ContactStep,
};

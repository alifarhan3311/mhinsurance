import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { CAREER_FORM, CONSENT_TEXT, FORM } from '../../content/forms.js';
import { useSubmit } from '../../hooks/useSubmit.js';
import { submitLead } from '../../lib/api.js';
import { careerSchema } from '../../lib/validators.js';
import { Input, Select, Textarea } from '../ui/index.js';
import {
  ConsentField,
  FormError,
  FormSuccess,
  Honeypot,
  SubmitButton,
  fieldProps,
} from './parts.jsx';

export default function CareerForm() {
  const form = useForm({ resolver: zodResolver(careerSchema.loose()) });
  const field = fieldProps(form);
  const { status, error, submit } = useSubmit(({ experience, consent, ...values }) =>
    submitLead({
      type: 'career',
      ...values,
      details: { experience },
      consent: { given: consent, text: CONSENT_TEXT },
    }),
  );

  if (status === 'sent') return <FormSuccess>{CAREER_FORM.success}</FormSuccess>;
  return (
    <form
      noValidate
      onSubmit={form.handleSubmit(submit)}
      className="relative grid gap-x-5 gap-y-6 sm:grid-cols-2"
    >
      <Input label={FORM.labels.firstName} autoComplete="given-name" {...field('firstName')} />
      <Input label={FORM.labels.lastName} autoComplete="family-name" {...field('lastName')} />
      <Input label={FORM.labels.email} type="email" autoComplete="email" {...field('email')} />
      <Input label={FORM.labels.phone} type="tel" autoComplete="tel" {...field('phone')} />
      <Input label={FORM.labels.city} autoComplete="address-level2" {...field('city')} />
      <Select
        label={FORM.labels.experience}
        placeholder={FORM.placeholders.choose}
        options={CAREER_FORM.experience}
        {...field('experience')}
      />
      <Textarea
        className="sm:col-span-2"
        label={FORM.labels.motivation}
        {...field('message')}
      />
      <ConsentField className="sm:col-span-2" {...field('consent')} />
      <Honeypot {...form.register('website')} />
      <div className="grid justify-items-start gap-4 sm:col-span-2">
        <FormError>{error}</FormError>
        <SubmitButton sending={status === 'sending'}>{CAREER_FORM.submit}</SubmitButton>
      </div>
    </form>
  );
}

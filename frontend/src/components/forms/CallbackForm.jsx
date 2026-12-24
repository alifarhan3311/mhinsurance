import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { CALLBACK_FORM, CONSENT_TEXT, FORM } from '../../content/forms.js';
import { useSubmit } from '../../hooks/useSubmit.js';
import { splitName, submitLead } from '../../lib/api.js';
import { callbackSchema } from '../../lib/validators.js';
import { Input } from '../ui/index.js';
import {
  ConsentField,
  FormError,
  FormSuccess,
  Honeypot,
  ServiceSelect,
  SubmitButton,
  fieldProps,
} from './parts.jsx';

export default function CallbackForm() {
  const form = useForm({ resolver: zodResolver(callbackSchema.loose()) });
  const field = fieldProps(form);
  const { status, error, submit } = useSubmit(({ name, phone, service, website }) =>
    submitLead({
      type: 'quote',
      ...splitName(name),
      phone,
      services: service ? [service] : [],
      preferredContact: 'phone',
      consent: { given: true, text: CONSENT_TEXT },
      website,
    }),
  );

  if (status === 'sent') return <FormSuccess>{CALLBACK_FORM.success}</FormSuccess>;
  return (
    <form noValidate onSubmit={form.handleSubmit(submit)} className="relative grid gap-5 text-ink">
      <Input label={FORM.labels.name} autoComplete="name" {...field('name')} />
      <Input label={FORM.labels.phone} type="tel" autoComplete="tel" {...field('phone')} />
      <ServiceSelect {...field('service')} />
      <ConsentField {...field('consent')} />
      <Honeypot {...form.register('website')} />
      <FormError>{error}</FormError>
      <SubmitButton sending={status === 'sending'}>{CALLBACK_FORM.submit}</SubmitButton>
    </form>
  );
}

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { CONSENT_TEXT, CONTACT_FORM, FORM } from '../../content/forms.js';
import { useSubmit } from '../../hooks/useSubmit.js';
import { splitName, submitLead } from '../../lib/api.js';
import { contactSchema } from '../../lib/validators.js';
import { Input, Textarea } from '../ui/index.js';
import {
  ConsentField,
  FormError,
  FormSuccess,
  Honeypot,
  ServiceSelect,
  SubmitButton,
  fieldProps,
} from './parts.jsx';

export default function ContactForm() {
  const form = useForm({ resolver: zodResolver(contactSchema.loose()) });
  const field = fieldProps(form);
  const { status, error, submit } = useSubmit(
    ({ name, email, phone, subject, service, message, website }) =>
      submitLead({
        type: 'contact',
        ...splitName(name),
        email,
        phone,
        services: service ? [service] : [],
        details: { subject },
        message,
        consent: { given: true, text: CONSENT_TEXT },
        website,
      }),
  );

  if (status === 'sent') return <FormSuccess>{CONTACT_FORM.success}</FormSuccess>;
  return (
    <form
      noValidate
      onSubmit={form.handleSubmit(submit)}
      className="relative grid gap-x-5 gap-y-6 sm:grid-cols-2 [&>*]:sm:col-span-2"
    >
      <Input label={FORM.labels.name} autoComplete="name" {...field('name')} />
      <Input
        label={FORM.labels.email}
        type="email"
        autoComplete="email"
        className="sm:!col-span-1"
        {...field('email')}
      />
      <Input
        label={FORM.labels.phone}
        type="tel"
        autoComplete="tel"
        className="sm:!col-span-1"
        {...field('phone')}
      />
      <Input label={FORM.labels.subject} {...field('subject')} />
      <ServiceSelect {...field('service')} />
      <Textarea label={FORM.labels.message} {...field('message')} />
      <ConsentField {...field('consent')} />
      <Honeypot {...form.register('website')} />
      <FormError>{error}</FormError>
      <SubmitButton sending={status === 'sending'} className="justify-self-start">
        {CONTACT_FORM.submit}
      </SubmitButton>
    </form>
  );
}

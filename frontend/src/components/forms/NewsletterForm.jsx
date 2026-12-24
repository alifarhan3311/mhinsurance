import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { FORM, NEWSLETTER_CONSENT_TEXT, NEWSLETTER_FORM } from '../../content/forms.js';
import { useSubmit } from '../../hooks/useSubmit.js';
import { subscribe } from '../../lib/api.js';
import { newsletterSchema } from '../../lib/validators.js';
import { Input } from '../ui/index.js';
import {
  ConsentField,
  FormError,
  FormSuccess,
  Honeypot,
  SubmitButton,
  fieldProps,
} from './parts.jsx';

export default function NewsletterForm() {
  const form = useForm({ resolver: zodResolver(newsletterSchema.loose()) });
  const field = fieldProps(form);
  const { status, error, submit } = useSubmit(({ email, website }) =>
    subscribe({ email, website, consent: { given: true, text: NEWSLETTER_CONSENT_TEXT } }),
  );

  if (status === 'sent') return <FormSuccess>{NEWSLETTER_FORM.success}</FormSuccess>;
  return (
    <form noValidate onSubmit={form.handleSubmit(submit)} className="relative grid gap-5">
      <Input label={FORM.labels.email} type="email" autoComplete="email" {...field('email')} />
      <ConsentField text={NEWSLETTER_CONSENT_TEXT} {...field('consent')} />
      <Honeypot {...form.register('website')} />
      <FormError>{error}</FormError>
      <SubmitButton sending={status === 'sending'} className="justify-self-start">
        {NEWSLETTER_FORM.submit}
      </SubmitButton>
    </form>
  );
}

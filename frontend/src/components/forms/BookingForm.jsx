import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { BOOKING_FORM, CONSENT_TEXT, FORM } from '../../content/forms.js';
import { useSubmit } from '../../hooks/useSubmit.js';
import { requestAppointment } from '../../lib/api.js';
import { BOOKING_TIMES, firstBookableDate, lastBookableDate } from '../../lib/booking.js';
import { bookingSchema } from '../../lib/validators.js';
import { Input, Select } from '../ui/index.js';
import {
  ConsentField,
  FormError,
  FormSuccess,
  Honeypot,
  ServiceSelect,
  SubmitButton,
  fieldProps,
} from './parts.jsx';

export default function BookingForm() {
  const form = useForm({ resolver: zodResolver(bookingSchema.loose()) });
  const field = fieldProps(form);
  const { status, error, submit } = useSubmit((values) =>
    requestAppointment({ ...values, consent: { given: true, text: CONSENT_TEXT } }),
  );

  if (status === 'sent') return <FormSuccess>{BOOKING_FORM.success}</FormSuccess>;
  return (
    <form
      noValidate
      onSubmit={form.handleSubmit(submit)}
      className="relative grid gap-x-5 gap-y-6 sm:grid-cols-2"
    >
      <Input label={FORM.labels.name} autoComplete="name" {...field('name')} />
      <Input label={FORM.labels.phone} type="tel" autoComplete="tel" {...field('phone')} />
      <Input label={FORM.labels.email} type="email" autoComplete="email" {...field('email')} />
      <ServiceSelect {...field('service')} />
      <Input
        label={FORM.labels.date}
        type="date"
        min={firstBookableDate()}
        max={lastBookableDate()}
        hint={FORM.hints.officeHours}
        {...field('date')}
      />
      <Select
        label={FORM.labels.time}
        placeholder={FORM.placeholders.choose}
        options={BOOKING_TIMES}
        {...field('time')}
      />
      <ConsentField className="sm:col-span-2" {...field('consent')} />
      <Honeypot {...form.register('website')} />
      <div className="grid justify-items-start gap-4 sm:col-span-2">
        <FormError>{error}</FormError>
        <SubmitButton sending={status === 'sending'}>{BOOKING_FORM.submit}</SubmitButton>
      </div>
    </form>
  );
}

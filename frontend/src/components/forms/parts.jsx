import { forwardRef } from 'react';
import { CircleCheck } from 'lucide-react';
import { CONSENT_TEXT, FORM } from '../../content/forms.js';
import { SERVICES } from '../../content/services.js';
import { Button, Checkbox, Select } from '../ui/index.js';

export const ConsentField = forwardRef(function ConsentField({ text = CONSENT_TEXT, ...props }, ref) {
  return <Checkbox ref={ref} label={text} {...props} />;
});

/** Hidden field that people never see. Bots fill it in and the server drops the request. */
export const Honeypot = forwardRef(function Honeypot(props, ref) {
  return (
    <div aria-hidden="true" className="absolute -left-[9999px]">
      <label>
        {FORM.labels.leaveEmpty}
        <input ref={ref} type="text" tabIndex={-1} autoComplete="off" {...props} />
      </label>
    </div>
  );
});

const serviceOptions = SERVICES.map(({ slug, name }) => ({ value: slug, label: name }));

export const ServiceSelect = forwardRef(function ServiceSelect(props, ref) {
  return (
    <Select
      ref={ref}
      label={FORM.labels.service}
      placeholder={FORM.placeholders.notSure}
      options={serviceOptions}
      {...props}
    />
  );
});

export function SubmitButton({ sending, children, ...props }) {
  return (
    <Button type="submit" size="lg" disabled={sending} {...props}>
      {sending ? FORM.sending : children}
    </Button>
  );
}

export function FormError({ children }) {
  return (
    <p role="alert" className="font-medium text-danger empty:hidden">
      {children}
    </p>
  );
}

export function FormSuccess({ children }) {
  return (
    <p
      role="status"
      tabIndex={-1}
      ref={(element) => element?.focus()}
      className="flex items-start gap-3 rounded-card bg-brand-50 p-6 text-lg text-ink outline-none"
    >
      <CircleCheck aria-hidden="true" className="mt-0.5 size-6 shrink-0 text-brand" />
      {children}
    </p>
  );
}

/** Props shared by a field and its error: `{...field('email')}`. */
export const fieldProps =
  ({ register, formState: { errors } }) =>
  (name) => ({ ...register(name), error: errors[name]?.message });

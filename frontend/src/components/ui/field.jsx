import { useId } from 'react';
import clsx from 'clsx';

/** Ids that tie a control to its label, hint and error for screen readers. */
export function useField({ id, hint, error }) {
  const generatedId = useId();
  const fieldId = id ?? generatedId;
  const hintId = hint ? `${fieldId}-hint` : undefined;
  const errorId = error ? `${fieldId}-error` : undefined;
  return {
    hintId,
    errorId,
    controlProps: {
      id: fieldId,
      'aria-invalid': error ? true : undefined,
      'aria-describedby': [hintId, errorId].filter(Boolean).join(' ') || undefined,
    },
  };
}

export const controlClasses = (error) =>
  clsx(
    'min-h-12 w-full rounded-control border bg-white px-4 text-base text-ink',
    'transition-colors placeholder:text-slate-600 disabled:opacity-50',
    error ? 'border-danger' : 'border-slate-600/80 hover:border-ink',
  );

export function FieldMessages({ hint, hintId, error, errorId }) {
  return (
    <>
      {hint && (
        <p id={hintId} className="text-sm text-slate-600">
          {hint}
        </p>
      )}
      {error && (
        <p id={errorId} className="text-sm font-medium text-danger">
          {error}
        </p>
      )}
    </>
  );
}

export function FieldShell({ label, controlId, className, children, ...messages }) {
  return (
    <div className={clsx('grid content-start gap-2', className)}>
      <label htmlFor={controlId} className="font-medium">
        {label}
      </label>
      {children}
      <FieldMessages {...messages} />
    </div>
  );
}

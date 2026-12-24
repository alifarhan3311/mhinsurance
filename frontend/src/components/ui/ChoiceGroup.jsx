import { forwardRef, useId } from 'react';
import clsx from 'clsx';

/**
 * Radio buttons or checkboxes drawn as selectable boxes.
 * `options` is a list of `{ value, label }`, with an optional `icon`. Other props go to every input.
 */
const ChoiceGroup = forwardRef(function ChoiceGroup(
  { legend, hideLegend = false, type = 'radio', options, error, className, optionsClassName, ...props },
  ref,
) {
  const errorId = useId();
  return (
    <fieldset className={className} aria-describedby={error ? errorId : undefined}>
      <legend className={hideLegend ? 'sr-only' : 'mb-2 font-medium'}>{legend}</legend>
      <div className={clsx('grid gap-2.5', optionsClassName)}>
        {options.map(({ value, label, icon }) => (
          <label
            key={value}
            className={clsx(
              'flex min-h-12 cursor-pointer items-center gap-3 rounded-control border bg-white px-4 py-3 transition-colors',
              'has-[:checked]:border-ink has-[:checked]:bg-mist',
              'has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ink',
              error ? 'border-danger' : 'border-slate-600/80 hover:border-ink',
            )}
          >
            <input
              ref={ref}
              type={type}
              value={value}
              className="size-5 shrink-0 accent-ink outline-none"
              {...props}
            />
            {label}
            {icon}
          </label>
        ))}
      </div>
      {error && (
        <p id={errorId} className="mt-2 text-sm font-medium text-danger">
          {error}
        </p>
      )}
    </fieldset>
  );
});

export default ChoiceGroup;

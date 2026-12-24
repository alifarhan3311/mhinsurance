import { forwardRef } from 'react';
import { ChevronDown } from 'lucide-react';
import clsx from 'clsx';
import { FieldShell, controlClasses, useField } from './field.jsx';

/** `options` is a list of `{ value, label }`. */
const Select = forwardRef(function Select(
  { label, hint, error, id, options, placeholder, className, ...props },
  ref,
) {
  const { controlProps, hintId, errorId } = useField({ id, hint, error });
  return (
    <FieldShell
      {...{ label, hint, hintId, error, errorId, className }}
      controlId={controlProps.id}
    >
      <div className="relative">
        <select
          ref={ref}
          className={clsx(controlClasses(error), 'appearance-none pr-11')}
          {...props}
          {...controlProps}
        >
          {placeholder && <option value="">{placeholder}</option>}
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <ChevronDown
          aria-hidden="true"
          className="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2"
        />
      </div>
    </FieldShell>
  );
});

export default Select;

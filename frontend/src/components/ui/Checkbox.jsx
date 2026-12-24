import { forwardRef } from 'react';
import clsx from 'clsx';
import { FieldMessages, useField } from './field.jsx';

const Checkbox = forwardRef(function Checkbox(
  { label, hint, error, id, className, ...props },
  ref,
) {
  const { controlProps, hintId, errorId } = useField({ id, hint, error });
  return (
    <div className={clsx('grid content-start gap-2', className)}>
      <label htmlFor={controlProps.id} className="flex cursor-pointer items-start gap-3">
        <input
          ref={ref}
          type="checkbox"
          className="mt-0.5 size-5 shrink-0 cursor-pointer accent-brand"
          {...props}
          {...controlProps}
        />
        <span>{label}</span>
      </label>
      <FieldMessages {...{ hint, hintId, error, errorId }} />
    </div>
  );
});

export default Checkbox;

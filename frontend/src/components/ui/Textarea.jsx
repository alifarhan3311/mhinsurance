import { forwardRef } from 'react';
import clsx from 'clsx';
import { FieldShell, controlClasses, useField } from './field.jsx';

const Textarea = forwardRef(function Textarea(
  { label, hint, error, id, rows = 5, className, ...props },
  ref,
) {
  const { controlProps, hintId, errorId } = useField({ id, hint, error });
  return (
    <FieldShell
      {...{ label, hint, hintId, error, errorId, className }}
      controlId={controlProps.id}
    >
      <textarea
        ref={ref}
        rows={rows}
        className={clsx(controlClasses(error), 'py-3')}
        {...props}
        {...controlProps}
      />
    </FieldShell>
  );
});

export default Textarea;

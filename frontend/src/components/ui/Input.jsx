import { forwardRef } from 'react';
import { FieldShell, controlClasses, useField } from './field.jsx';

const Input = forwardRef(function Input({ label, hint, error, id, className, ...props }, ref) {
  const { controlProps, hintId, errorId } = useField({ id, hint, error });
  return (
    <FieldShell
      {...{ label, hint, hintId, error, errorId, className }}
      controlId={controlProps.id}
    >
      <input ref={ref} className={controlClasses(error)} {...props} {...controlProps} />
    </FieldShell>
  );
});

export default Input;

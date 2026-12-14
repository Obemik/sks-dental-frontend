import { forwardRef } from 'react';
import Field, { useFieldIds } from './Field';
import styles from './Field.module.css';

const AddonInput = forwardRef(function AddonInput(
  { label, error, hint, tone, className = '', id, disabled, start, end, ...props },
  ref,
) {
  const { controlId, errorId, hintId } = useFieldIds(id);
  const wrapperClasses = [
    styles.control,
    styles.withAddon,
    error && styles.invalid,
    disabled && styles.disabled,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <Field
      label={label}
      htmlFor={controlId}
      error={error}
      errorId={errorId}
      hint={hint}
      hintId={hintId}
      tone={tone}
      className={className}
    >
      <div className={wrapperClasses}>
        {start}
        <input
          ref={ref}
          id={controlId}
          disabled={disabled}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : hint ? hintId : undefined}
          {...props}
        />
        {end}
      </div>
    </Field>
  );
});

export default AddonInput;

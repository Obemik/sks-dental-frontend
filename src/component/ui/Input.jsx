import Field, { useFieldIds } from './Field';
import styles from './Field.module.css';

export default function Input({ label, error, hint, tone, className = '', id, ...props }) {
  const { controlId, errorId, hintId } = useFieldIds(id);
  const describedBy = error ? errorId : hint ? hintId : undefined;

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
      <input
        id={controlId}
        className={styles.control}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        {...props}
      />
    </Field>
  );
}

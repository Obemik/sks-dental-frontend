import Field, { useFieldIds } from './Field';
import fieldStyles from './Field.module.css';
import styles from './Textarea.module.css';

export default function Textarea({
  label,
  error,
  hint,
  tone,
  maxLength,
  value = '',
  rows = 4,
  className = '',
  id,
  ...props
}) {
  const { controlId, errorId, hintId } = useFieldIds(id);
  const counterId = `${controlId}-counter`;
  const describedBy = [error ? errorId : hint ? hintId : null, maxLength ? counterId : null]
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
      <div className={styles.wrap}>
        <textarea
          id={controlId}
          className={`${fieldStyles.control} ${styles.textarea}`}
          rows={rows}
          maxLength={maxLength}
          value={value}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy || undefined}
          {...props}
        />
        {maxLength && (
          <span id={counterId} className={styles.counter}>
            {value.length} / {maxLength}
          </span>
        )}
      </div>
    </Field>
  );
}

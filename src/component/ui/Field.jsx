import { useId } from 'react';
import styles from './Field.module.css';

export function useFieldIds(id) {
  const autoId = useId();
  const controlId = id ?? autoId;
  return { controlId, errorId: `${controlId}-error`, hintId: `${controlId}-hint` };
}

export default function Field({
  label,
  htmlFor,
  error,
  errorId,
  hint,
  hintId,
  tone,
  className = '',
  children,
}) {
  const classes = [styles.field, tone === 'gold' && styles.gold, className].filter(Boolean).join(' ');

  return (
    <div className={classes}>
      {label && (
        <label className={styles.label} htmlFor={htmlFor}>
          {label}
        </label>
      )}
      {children}
      {error ? (
        <p id={errorId} className={styles.error} role="alert">
          {error}
        </p>
      ) : (
        hint && (
          <p id={hintId} className={styles.hint}>
            {hint}
          </p>
        )
      )}
    </div>
  );
}

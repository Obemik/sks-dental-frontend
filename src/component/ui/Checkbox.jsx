import { useId } from 'react';
import Icon from './Icon';
import styles from './Checkbox.module.css';

export default function Checkbox({
  label,
  appearance = 'default',
  tone,
  error,
  className = '',
  id,
  ...props
}) {
  const autoId = useId();
  const inputId = id ?? autoId;
  const classes = [
    styles.root,
    styles[appearance],
    tone === 'gold' && styles.gold,
    props.disabled && styles.disabled,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={classes}>
      <label className={styles.row} htmlFor={inputId}>
        <span className={styles.boxWrap}>
          <input
            id={inputId}
            type="checkbox"
            className={styles.input}
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? `${inputId}-error` : undefined}
            {...props}
          />
          <span className={styles.box} aria-hidden="true">
            <Icon name="check" size={20} className={styles.mark} />
          </span>
        </span>
        {label && <span className={styles.label}>{label}</span>}
      </label>
      {error && (
        <p id={`${inputId}-error`} className={styles.error} role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

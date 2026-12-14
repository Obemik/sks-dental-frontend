import { useId } from 'react';
import styles from './Radio.module.css';

export default function Radio({ label, className = '', id, ...props }) {
  const autoId = useId();
  const inputId = id ?? autoId;

  return (
    <label
      className={[styles.row, props.disabled && styles.disabled, className].filter(Boolean).join(' ')}
      htmlFor={inputId}
    >
      <span className={styles.wrap}>
        <input id={inputId} type="radio" className={styles.input} {...props} />
        <span className={styles.circle} aria-hidden="true" />
      </span>
      {label && <span className={styles.label}>{label}</span>}
    </label>
  );
}

import { useId } from 'react';
import styles from './Toggle.module.css';

export default function Toggle({ label, shape = 'round', className = '', id, ...props }) {
  const autoId = useId();
  const inputId = id ?? autoId;

  return (
    <label
      className={[styles.row, styles[shape], props.disabled && styles.disabled, className]
        .filter(Boolean)
        .join(' ')}
      htmlFor={inputId}
    >
      <span className={styles.wrap}>
        <input id={inputId} type="checkbox" role="switch" className={styles.input} {...props} />
        <span className={styles.track} aria-hidden="true">
          <span className={styles.knob} />
        </span>
      </span>
      {label && <span className={styles.label}>{label}</span>}
    </label>
  );
}

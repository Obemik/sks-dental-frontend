import Icon from './Icon';
import styles from './Choice.module.css';

export function OptionCard({ name, value, checked, onChange, title, description, disabled, className = '' }) {
  return (
    <label
      className={[styles.option, checked && styles.optionChecked, disabled && styles.optionDisabled, className]
        .filter(Boolean)
        .join(' ')}
    >
      <input
        type="radio"
        className={styles.native}
        name={name}
        value={value}
        checked={checked}
        disabled={disabled}
        onChange={() => onChange?.(value)}
      />
      <span className={styles.radio} aria-hidden="true">
        {checked && <Icon name="check-small" size={14} />}
      </span>
      <span className={styles.optionCopy}>
        <span className={styles.optionTitle}>{title}</span>
        {description && <span className={styles.optionText}>{description}</span>}
      </span>
    </label>
  );
}

export function SegmentedToggle({ options, value, onChange, label, className = '' }) {
  return (
    <div className={`${styles.segmented} ${className}`} role="group" aria-label={label}>
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          className={option.value === value ? `${styles.segment} ${styles.segmentActive}` : styles.segment}
          aria-pressed={option.value === value}
          disabled={option.disabled}
          onClick={() => onChange?.(option.value)}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

import Field, { useFieldIds } from './Field';
import Icon from './Icon';
import fieldStyles from './Field.module.css';
import styles from './NumberStepper.module.css';

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

export default function NumberStepper({
  label,
  value,
  onChange,
  min = 0,
  max = 99,
  step = 1,
  disabled = false,
  className = '',
  id,
}) {
  const { controlId } = useFieldIds(id);
  const set = (next) => onChange?.(clamp(next, min, max));

  return (
    <Field label={label} htmlFor={controlId} className={className}>
      <div className={styles.stepper}>
        <button
          type="button"
          className={`${styles.step} ${styles.minus}`}
          aria-label="Зменшити"
          disabled={disabled || value <= min}
          onClick={() => set(value - step)}
        >
          <Icon name="minus" size={18} />
        </button>
        <input
          id={controlId}
          className={`${fieldStyles.control} ${styles.input}`}
          type="number"
          inputMode="numeric"
          min={min}
          max={max}
          step={step}
          value={value}
          disabled={disabled}
          onChange={(event) => {
            const parsed = Number(event.target.value);
            if (event.target.value !== '' && !Number.isNaN(parsed)) set(parsed);
          }}
        />
        <button
          type="button"
          className={`${styles.step} ${styles.plus}`}
          aria-label="Збільшити"
          disabled={disabled || value >= max}
          onClick={() => set(value + step)}
        >
          <Icon name="plus" size={18} />
        </button>
      </div>
    </Field>
  );
}

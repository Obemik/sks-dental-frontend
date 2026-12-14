import Icon from './Icon';
import styles from './Progress.module.css';

export function Slider({ label, value, onChange, min = 0, max = 100, step = 1, disabled, className = '' }) {
  const percent = ((value - min) / (max - min)) * 100;

  return (
    <label className={`${styles.slider} ${className}`}>
      {label && <span className={styles.label}>{label}</span>}
      <input
        type="range"
        className={styles.range}
        style={{ '--fill': `${percent}%` }}
        min={min}
        max={max}
        step={step}
        value={value}
        disabled={disabled}
        onChange={(event) => onChange?.(Number(event.target.value))}
      />
    </label>
  );
}

export function ProgressBar({ label, value, max = 100, className = '' }) {
  const percent = Math.round((Math.min(value, max) / max) * 100);

  return (
    <div className={`${styles.progress} ${className}`}>
      <div className={styles.progressHead}>
        <span className={styles.label}>{label}</span>
        <span className={styles.value}>{percent}%</span>
      </div>
      <div
        className={styles.track}
        role="progressbar"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={percent}
      >
        <span className={styles.fill} style={{ width: `${percent}%` }} />
      </div>
    </div>
  );
}

export function StepProgress({ steps, current, className = '' }) {
  return (
    <ol className={`${styles.steps} ${className}`}>
      {steps.map((step, index) => {
        const state = index < current ? 'done' : index === current ? 'current' : 'idle';
        return (
          <li key={step} className={`${styles.step} ${styles[state]}`} aria-current={state === 'current' ? 'step' : undefined}>
            <span className={styles.node}>
              {state === 'done' ? <Icon name="check" size={20} /> : index + 1}
            </span>
            <span className={styles.stepLabel}>{step}</span>
          </li>
        );
      })}
    </ol>
  );
}

export function PaginationDots({ count, active, onChange, label = 'Слайди', className = '' }) {
  return (
    <div className={`${styles.dots} ${className}`} role="group" aria-label={label}>
      {Array.from({ length: count }, (_, index) => (
        <button
          key={index}
          type="button"
          className={index === active ? `${styles.dot} ${styles.dotActive}` : styles.dot}
          aria-label={`Слайд ${index + 1}`}
          aria-current={index === active ? 'true' : undefined}
          onClick={() => onChange?.(index)}
        />
      ))}
    </div>
  );
}

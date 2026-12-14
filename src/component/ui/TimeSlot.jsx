import styles from './TimeSlot.module.css';

export default function TimeSlot({ time, selected = false, disabled = false, onSelect, className = '' }) {
  return (
    <button
      type="button"
      className={[styles.slot, selected && styles.selected, className].filter(Boolean).join(' ')}
      aria-pressed={selected}
      disabled={disabled}
      onClick={() => onSelect?.(time)}
    >
      {disabled ? <s>{time}</s> : time}
    </button>
  );
}

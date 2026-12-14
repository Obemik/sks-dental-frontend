import styles from './FilterTag.module.css';

export default function FilterTag({ active = false, className = '', children, ...props }) {
  return (
    <button
      type="button"
      className={[styles.tag, active && styles.active, className].filter(Boolean).join(' ')}
      aria-pressed={active}
      {...props}
    >
      {children}
    </button>
  );
}

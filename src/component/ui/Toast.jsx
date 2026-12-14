import Icon from './Icon';
import styles from './Toast.module.css';

export default function Toast({ title, text, onClose, className = '' }) {
  return (
    <div className={`${styles.toast} ${className}`} role="status">
      <span className={styles.badge} aria-hidden="true">
        <Icon name="check-small" size={18} />
      </span>
      <div className={styles.copy}>
        <p className={styles.title}>{title}</p>
        {text && <p className={styles.text}>{text}</p>}
      </div>
      {onClose && (
        <button type="button" className={styles.close} aria-label="Закрити сповіщення" onClick={onClose}>
          <Icon name="close" size={16} />
        </button>
      )}
    </div>
  );
}

import Icon from '../ui/Icon';
import styles from './MetricCard.module.css';

export default function MetricCard({ label, value, badge, icon = 'calendar', className = '' }) {
  return (
    <article className={`${styles.card} ${className}`}>
      <p className={styles.label}>{label}</p>
      <p className={styles.value}>{value}</p>
      {badge && <p className={styles.badge}>{badge}</p>}
      <span className={styles.icon} aria-hidden="true">
        <Icon name={icon} size={18} />
      </span>
    </article>
  );
}

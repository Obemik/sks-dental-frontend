import successIcon from '../../data/img/ui/alert-success.svg';
import Icon from './Icon';
import styles from './Alert.module.css';

export default function Alert({ type = 'success', title, children, className = '' }) {
  const role = type === 'danger' ? 'alert' : 'status';

  return (
    <div className={`${styles.alert} ${styles[type]} ${className}`} role={role}>
      {type === 'success' && <img className={styles.icon} src={successIcon} alt="" width="24" height="24" />}
      {type === 'info' && (
        <span className={`${styles.icon} ${styles.infoIcon}`} aria-hidden="true">
          i
        </span>
      )}
      {type === 'danger' && (
        <span className={`${styles.icon} ${styles.dangerIcon}`} aria-hidden="true">
          <Icon name="warning" size={16} />
        </span>
      )}
      <div className={styles.copy}>
        {title && <p className={styles.title}>{title}</p>}
        <div className={styles.text}>{children}</div>
      </div>
    </div>
  );
}

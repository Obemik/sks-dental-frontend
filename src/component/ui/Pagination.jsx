import Icon from './Icon';
import styles from './Pagination.module.css';

export default function Pagination({ page, total, onChange, label = 'Сторінки', className = '' }) {
  if (total <= 1) return null;
  const pages = Array.from({ length: total }, (_, index) => index + 1);

  return (
    <nav className={`${styles.root} ${className}`} aria-label={label}>
      {page > 1 && (
        <button
          type="button"
          className={styles.item}
          aria-label="Попередня сторінка"
          onClick={() => onChange(page - 1)}
        >
          <Icon name="chevron-right" size={12} className={styles.prev} />
        </button>
      )}
      {pages.map((number) => (
        <button
          key={number}
          type="button"
          className={number === page ? `${styles.item} ${styles.active}` : styles.item}
          aria-current={number === page ? 'page' : undefined}
          onClick={() => onChange(number)}
        >
          {number}
        </button>
      ))}
      {page < total && (
        <button
          type="button"
          className={styles.item}
          aria-label="Наступна сторінка"
          onClick={() => onChange(page + 1)}
        >
          <Icon name="chevron-right" size={12} />
        </button>
      )}
    </nav>
  );
}

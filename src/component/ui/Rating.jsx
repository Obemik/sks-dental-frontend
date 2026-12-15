import { formatRating } from '../../utils/format';
import Icon from './Icon';
import styles from './Rating.module.css';

const STARS = [1, 2, 3, 4, 5];

export default function Rating({ value }) {
  const label = formatRating(value);

  return (
    <div className={styles.rating} role="img" aria-label={`Рейтинг ${label} із 5`}>
      <span className={styles.value}>{label}</span>
      <span className={styles.stars}>
        {STARS.map((star) => (
          <Icon key={star} name="star" size={20} className={star <= Math.round(value) ? '' : styles.empty} />
        ))}
      </span>
    </div>
  );
}

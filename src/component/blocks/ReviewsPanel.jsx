import { getReviews } from '../../api/reviews';
import { getStats } from '../../api/stats';
import { useAsync } from '../../hooks/useAsync';
import Button from '../ui/Button';
import Rating from '../ui/Rating';
import SectionTitle from '../ui/SectionTitle';
import Skeleton from '../ui/Skeleton';
import StateMessage from '../ui/StateMessage';
import styles from './ReviewsPanel.module.css';

const fetchReview = () => getReviews({ placement: 'services', limit: 1 });

export default function ReviewsPanel() {
  const stats = useAsync(getStats);
  const { status, data, retry } = useAsync(fetchReview);
  const review = data?.items[0];

  return (
    <section className={styles.panel} aria-labelledby="reviews-title">
      <div className={styles.intro}>
        <SectionTitle id="reviews-title">Відгуки пацієнтів</SectionTitle>
        <p className={styles.text}>Довіра пацієнтів — найважливіша оцінка нашої роботи.</p>
        {stats.status === 'loading' && <Skeleton className={styles.skeletonRating} />}
        {stats.data?.rating != null && <Rating value={stats.data.rating} />}
        <Button variant="secondary" arrow to="/reviews">
          Усі відгуки
        </Button>
      </div>

      <div className={styles.review}>
        {status === 'loading' && (
          <div className={styles.card} aria-busy="true" aria-label="Завантаження відгуку">
            <Skeleton className={styles.skeletonText} />
            <Skeleton className={styles.skeletonAuthor} />
          </div>
        )}
        {status === 'error' && <StateMessage title="Не вдалося завантажити відгуки" onRetry={retry} />}
        {status === 'success' && !review && <StateMessage title="Відгуків поки немає" />}
        {review && (
          <figure className={styles.card}>
            <blockquote className={styles.quote}>«{review.text}»</blockquote>
            <figcaption className={styles.author}>
              <span className={styles.avatar} aria-hidden="true" />
              {review.city ? `${review.authorName} · ${review.city}` : review.authorName}
            </figcaption>
          </figure>
        )}
      </div>
    </section>
  );
}

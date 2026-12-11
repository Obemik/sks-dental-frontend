import { getReviews } from '../../../../api/reviews';
import ReviewCard, { ReviewCardSkeleton } from '../../../../component/cards/ReviewCard';
import Button from '../../../../component/ui/Button';
import SectionTitle from '../../../../component/ui/SectionTitle';
import StateMessage from '../../../../component/ui/StateMessage';
import { useAsync } from '../../../../hooks/useAsync';
import styles from './Reviews.module.css';

// На Головній у макеті один відгук: беремо найновіший схвалений
const fetchLatest = () => getReviews({ limit: 1 });

export default function Reviews() {
  const { status, data, retry } = useAsync(fetchLatest);
  const review = data?.items[0];

  return (
    <section className={styles.section} aria-labelledby="reviews-title">
      <div className={styles.intro}>
        <SectionTitle id="reviews-title">Відгуки наших пацієнтів</SectionTitle>
        <p>Довіра починається з уваги до людини. Дізнайтеся, як пацієнти оцінюють свій досвід лікування.</p>
        <Button variant="outline" arrow to="/reviews">
          Усі відгуки
        </Button>
      </div>

      <div className={styles.review}>
        {status === 'loading' && <ReviewCardSkeleton />}
        {status === 'error' && (
          <StateMessage title="Не вдалося завантажити відгуки" onRetry={retry} />
        )}
        {status === 'success' && !review && (
          <StateMessage title="Відгуків поки немає" text="Будьте першим, хто поділиться враженнями." />
        )}
        {review && <ReviewCard review={review} />}
      </div>
    </section>
  );
}

import Skeleton from '../ui/Skeleton';
import styles from './ReviewCard.module.css';

export default function ReviewCard({ review }) {
  const { title, text, authorName, city } = review;

  return (
    <figure className={styles.card}>
      {title && <h3 className={styles.title}>{title}</h3>}
      {/* Лапки додаємо тут, у базі текст без них (docs/API.md) */}
      <blockquote className={styles.text}>«{text}»</blockquote>
      <figcaption className={styles.author}>
        {city ? `${authorName} · ${city}` : authorName}
      </figcaption>
    </figure>
  );
}

export function ReviewCardSkeleton() {
  return (
    <div className={styles.card} aria-hidden="true">
      <Skeleton className={styles.skeletonTitle} />
      <Skeleton className={styles.skeletonText} />
      <Skeleton className={styles.skeletonText} />
      <Skeleton className={styles.skeletonAuthor} />
    </div>
  );
}

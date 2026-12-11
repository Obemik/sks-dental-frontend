import Button from '../ui/Button';
import Skeleton from '../ui/Skeleton';
import styles from './ServiceCard.module.css';

// Service Card (Figma 41:37). Поки немає фото, показуємо м'ятну заглушку, як у макеті.
export default function ServiceCard({ service }) {
  const { slug, title, shortDescription, imageUrl } = service;

  return (
    <article className={styles.card}>
      <div className={styles.photo}>
        {imageUrl && <img src={imageUrl} alt="" loading="lazy" />}
      </div>
      <h3 className={styles.title}>{title}</h3>
      <p className={styles.text}>{shortDescription}</p>
      <Button
        variant="link"
        arrow
        to={`/services/${slug}`}
        aria-label={`Детальніше: ${title}`}
      >
        Детальніше
      </Button>
    </article>
  );
}

export function ServiceCardSkeleton() {
  return (
    <div className={styles.card} aria-hidden="true">
      <Skeleton className={styles.photo} />
      <Skeleton className={styles.skeletonTitle} />
      <Skeleton className={styles.skeletonText} />
      <Skeleton className={styles.skeletonText} />
    </div>
  );
}

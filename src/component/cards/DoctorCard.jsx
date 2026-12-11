import Skeleton from '../ui/Skeleton';
import styles from './DoctorCard.module.css';

// Doctor Card (Figma 41:46). Сторінки лікаря ще немає (макета теж), тому картка без посилання.
export default function DoctorCard({ doctor }) {
  const { fullName, position, photoUrl } = doctor;

  return (
    <article className={styles.card}>
      <div className={styles.photo}>
        {photoUrl && <img src={photoUrl} alt={fullName} loading="lazy" />}
      </div>
      <span className={styles.badge}>Команда Dentist Clinic</span>
      <h3 className={styles.name}>{fullName}</h3>
      <p className={styles.position}>{position}</p>
    </article>
  );
}

export function DoctorCardSkeleton() {
  return (
    <div className={styles.card} aria-hidden="true">
      <Skeleton className={styles.photo} />
      <Skeleton className={styles.skeletonBadge} />
      <Skeleton className={styles.skeletonName} />
      <Skeleton className={styles.skeletonPosition} />
    </div>
  );
}

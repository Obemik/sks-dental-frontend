import { Link } from 'react-router-dom';
import { formatYears } from '../../utils/format';
import Skeleton from '../ui/Skeleton';
import styles from './DoctorCard.module.css';

export default function DoctorCard({ doctor, showExperience = false }) {
  const { slug, fullName, position, photoUrl, experienceYears } = doctor;

  return (
    <Link to={`/doctors/${slug}`} className={styles.card}>
      <div className={styles.photo}>
        {photoUrl && <img src={photoUrl} alt="" loading="lazy" />}
      </div>
      <span className={styles.badge}>
        {showExperience ? `Стаж ${formatYears(experienceYears)}` : 'Команда Dentist Clinic'}
      </span>
      <h3 className={styles.name}>{fullName}</h3>
      <p className={styles.position}>{position}</p>
    </Link>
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

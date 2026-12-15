import StateMessage from '../ui/StateMessage';
import DoctorCard, { DoctorCardSkeleton } from './DoctorCard';
import styles from './DoctorList.module.css';

export default function DoctorList({ status, data, retry, skeletons = 4, showExperience = false, columns = 4 }) {
  const gridClass = columns === 2 ? `${styles.grid} ${styles.two}` : styles.grid;

  if (status === 'loading') {
    return (
      <div className={gridClass} aria-busy="true" aria-label="Завантаження лікарів">
        {Array.from({ length: skeletons }, (_, i) => (
          <DoctorCardSkeleton key={i} />
        ))}
      </div>
    );
  }

  if (status === 'error') {
    return (
      <StateMessage
        title="Не вдалося завантажити лікарів"
        text="Перевірте з’єднання з інтернетом і спробуйте ще раз."
        onRetry={retry}
      />
    );
  }

  if (data.items.length === 0) {
    return <StateMessage title="Інформація про лікарів скоро з’явиться" />;
  }

  return (
    <ul className={gridClass}>
      {data.items.map((doctor) => (
        <li key={doctor.id} className={styles.item}>
          <DoctorCard doctor={doctor} showExperience={showExperience} />
        </li>
      ))}
    </ul>
  );
}

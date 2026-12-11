import { getDoctors } from '../../../../api/doctors';
import DoctorCard, { DoctorCardSkeleton } from '../../../../component/cards/DoctorCard';
import SectionTitle from '../../../../component/ui/SectionTitle';
import StateMessage from '../../../../component/ui/StateMessage';
import { useAsync } from '../../../../hooks/useAsync';
import styles from './Doctors.module.css';

const LIMIT = 4;
const fetchFeatured = () => getDoctors({ featured: true, limit: LIMIT });

export default function Doctors() {
  const { status, data, retry } = useAsync(fetchFeatured);

  return (
    <section className={styles.section} aria-labelledby="doctors-title">
      <SectionTitle id="doctors-title">Наші лікарі</SectionTitle>

      {status === 'loading' && (
        <div className={styles.grid} aria-busy="true" aria-label="Завантаження лікарів">
          {Array.from({ length: LIMIT }, (_, i) => (
            <DoctorCardSkeleton key={i} />
          ))}
        </div>
      )}

      {status === 'error' && (
        <StateMessage
          title="Не вдалося завантажити лікарів"
          text="Перевірте з’єднання з інтернетом і спробуйте ще раз."
          onRetry={retry}
        />
      )}

      {status === 'success' && data.items.length === 0 && (
        <StateMessage title="Інформація про лікарів скоро з’явиться" />
      )}

      {status === 'success' && data.items.length > 0 && (
        <ul className={styles.grid}>
          {data.items.map((doctor) => (
            <li key={doctor.id} className={styles.item}>
              <DoctorCard doctor={doctor} />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

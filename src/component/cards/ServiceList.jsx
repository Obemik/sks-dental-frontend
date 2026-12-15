import StateMessage from '../ui/StateMessage';
import ServiceCard, { ServiceCardSkeleton } from './ServiceCard';
import styles from './ServiceList.module.css';

export default function ServiceList({ status, items, retry, skeletons = 6 }) {
  if (status === 'loading') {
    return (
      <div className={styles.grid} aria-busy="true" aria-label="Завантаження послуг">
        {Array.from({ length: skeletons }, (_, i) => (
          <ServiceCardSkeleton key={i} />
        ))}
      </div>
    );
  }

  if (status === 'error') {
    return (
      <StateMessage
        title="Не вдалося завантажити послуги"
        text="Перевірте з’єднання з інтернетом і спробуйте ще раз."
        onRetry={retry}
      />
    );
  }

  if (items.length === 0) {
    return (
      <StateMessage
        title="Послуги скоро з’являться"
        text="Ми оновлюємо перелік послуг. Зателефонуйте нам, щоб дізнатися деталі."
      />
    );
  }

  return (
    <ul className={styles.grid}>
      {items.map((service) => (
        <li key={service.id} className={styles.item}>
          <ServiceCard service={service} />
        </li>
      ))}
    </ul>
  );
}

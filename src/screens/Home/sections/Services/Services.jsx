import { getServices } from '../../../../api/services';
import ServiceCard, { ServiceCardSkeleton } from '../../../../component/cards/ServiceCard';
import SectionTitle from '../../../../component/ui/SectionTitle';
import StateMessage from '../../../../component/ui/StateMessage';
import { useAsync } from '../../../../hooks/useAsync';
import styles from './Services.module.css';

const LIMIT = 6;
// Поза компонентом, щоб функція була стабільною для useAsync
const fetchPopular = () => getServices({ popular: true, limit: LIMIT });

export default function Services() {
  const { status, data, retry } = useAsync(fetchPopular);

  return (
    // id потрібен для кнопки «Наші послуги» в Hero
    <section id="services" className={styles.section} aria-labelledby="services-title">
      <div className={styles.head}>
        <SectionTitle id="services-title">Наші послуги</SectionTitle>
        <p className={styles.subtitle}>Здоров’я зубів. Природна естетика.</p>
        <p>
          Від профілактики до відновлення усмішки — комплексний підхід в одній клініці. Обговорюємо
          варіанти, етапи й вартість лікування, щоб ви могли прийняти зважене рішення.
        </p>
      </div>

      {status === 'loading' && (
        <div className={styles.grid} aria-busy="true" aria-label="Завантаження послуг">
          {Array.from({ length: LIMIT }, (_, i) => (
            <ServiceCardSkeleton key={i} />
          ))}
        </div>
      )}

      {status === 'error' && (
        <StateMessage
          title="Не вдалося завантажити послуги"
          text="Перевірте з’єднання з інтернетом і спробуйте ще раз."
          onRetry={retry}
        />
      )}

      {status === 'success' && data.items.length === 0 && (
        <StateMessage title="Послуги скоро з’являться" text="Ми оновлюємо перелік послуг. Зателефонуйте нам, щоб дізнатися деталі." />
      )}

      {status === 'success' && data.items.length > 0 && (
        <ul className={styles.grid}>
          {data.items.map((service) => (
            <li key={service.id} className={styles.item}>
              <ServiceCard service={service} />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

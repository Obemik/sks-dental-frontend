import ServiceList from '../../../../component/cards/ServiceList';
import SectionTitle from '../../../../component/ui/SectionTitle';
import { useServices } from '../../../../hooks/useServices';
import styles from './Services.module.css';

const LIMIT = 6;

export default function Services() {
  const services = useServices();
  const popular = services.items.filter((service) => service.isPopular).slice(0, LIMIT);

  return (
    <section id="services" className={styles.section} aria-labelledby="services-title">
      <div className={styles.head}>
        <SectionTitle id="services-title">Наші послуги</SectionTitle>
        <p className={styles.subtitle}>Здоров’я зубів. Природна естетика.</p>
        <p>
          Від профілактики до відновлення усмішки — комплексний підхід в одній клініці. Обговорюємо
          варіанти, етапи й вартість лікування, щоб ви могли прийняти зважене рішення.
        </p>
      </div>

      <ServiceList {...services} items={popular} skeletons={LIMIT} />
    </section>
  );
}

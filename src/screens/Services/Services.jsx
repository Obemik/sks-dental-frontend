import MilitaryBanner from '../../component/blocks/MilitaryBanner';
import PageBanner from '../../component/blocks/PageBanner';
import ReviewsPanel from '../../component/blocks/ReviewsPanel';
import ServiceList from '../../component/cards/ServiceList';
import SectionTitle from '../../component/ui/SectionTitle';
import banner from '../../data/img/services_banner.webp';
import { useServices } from '../../hooks/useServices';
import styles from './Services.module.css';

const breadcrumbs = [{ label: 'Головна', to: '/' }, { label: 'Послуги' }];

export default function Services() {
  const services = useServices();

  return (
    <>
      <PageBanner image={banner} variant="veil" breadcrumbs={breadcrumbs} title="Наші стоматологічні послуги" />
      <div className={`container ${styles.sections}`}>
        <section className={styles.catalog} aria-labelledby="services-title">
          <div className={styles.heading}>
            <SectionTitle id="services-title">Каталог послуг</SectionTitle>
            <p className={styles.intro}>
              Від профілактики до відновлення усмішки — оберіть потрібний напрям лікування.
            </p>
          </div>
          <ServiceList {...services} />
        </section>
        <ReviewsPanel />
        <MilitaryBanner />
      </div>
    </>
  );
}

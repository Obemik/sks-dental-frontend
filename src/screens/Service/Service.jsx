import { useCallback } from 'react';
import { useParams } from 'react-router-dom';
import { getService } from '../../api/services';
import MilitaryBanner from '../../component/blocks/MilitaryBanner';
import OpeningHours from '../../component/blocks/OpeningHours';
import PageBanner from '../../component/blocks/PageBanner';
import QuickBooking from '../../component/blocks/QuickBooking';
import BenefitCard from '../../component/cards/BenefitCard';
import DoctorList from '../../component/cards/DoctorList';
import Button from '../../component/ui/Button';
import Figure from '../../component/ui/Figure';
import NavList from '../../component/ui/NavList';
import PriceTable from '../../component/ui/PriceTable';
import SectionTitle from '../../component/ui/SectionTitle';
import Skeleton from '../../component/ui/Skeleton';
import StateMessage from '../../component/ui/StateMessage';
import { useAsync } from '../../hooks/useAsync';
import { useServices } from '../../hooks/useServices';
import styles from './Service.module.css';

const baseCrumbs = [
  { label: 'Головна', to: '/' },
  { label: 'Послуги', to: '/services' },
];

export default function ServicePage() {
  const { slug } = useParams();
  return <Service key={slug} slug={slug} />;
}

function Service({ slug }) {
  const fetchService = useCallback(() => getService(slug), [slug]);
  const { status, data: service, error, retry } = useAsync(fetchService);
  const notFound = status === 'error' && error?.response?.status === 404;

  const breadcrumbs = service ? [...baseCrumbs, { label: service.breadcrumbTitle }] : baseCrumbs;
  const title = service?.pageTitle ?? (notFound ? 'Послугу не знайдено' : 'Послуга');

  return (
    <>
      <PageBanner breadcrumbs={breadcrumbs} title={title} loading={status === 'loading'} />
      <div className={`container ${styles.page}`}>
        <div className={styles.columns}>
          <Sidebar serviceId={service?.id} />
          <div className={styles.main} aria-busy={status === 'loading'}>
            {status === 'loading' && <ServiceSkeleton />}
            {notFound && (
              <div className={styles.message}>
                <StateMessage
                  title="Такої послуги немає"
                  text="Можливо, посилання застаріло. Перегляньте каталог послуг."
                />
                <Button variant="secondary" to="/services">
                  Усі послуги
                </Button>
              </div>
            )}
            {status === 'error' && !notFound && (
              <StateMessage
                title="Не вдалося завантажити послугу"
                text="Перевірте з’єднання з інтернетом і спробуйте ще раз."
                onRetry={retry}
              />
            )}
            {status === 'success' && <ServiceContent service={service} />}
          </div>
        </div>
        <MilitaryBanner />
      </div>
    </>
  );
}

function Sidebar({ serviceId }) {
  const { status, items } = useServices();

  return (
    <div className={styles.sidebar}>
      {status === 'loading' && <Skeleton className={styles.skeletonNav} />}
      {items.length > 0 && (
        <NavList
          label="Послуги клініки"
          items={items.map(({ slug, navTitle }) => ({ to: `/services/${slug}`, label: navTitle }))}
        />
      )}
      <OpeningHours />
      <QuickBooking serviceId={serviceId} />
    </div>
  );
}

function ServiceContent({ service }) {
  const { introTitle, description, images, stagesTitle, stages, pricesTitle, priceNote, procedures, doctors } = service;
  const paragraphs = description.split(/\n{2,}/).filter(Boolean);

  return (
    <>
      <section className={styles.section} aria-labelledby="intro-title">
        <div className={styles.intro}>
          <SectionTitle id="intro-title">{introTitle}</SectionTitle>
          {paragraphs.map((text) => (
            <p key={text}>{text}</p>
          ))}
        </div>
        {images.length > 0 && (
          <div className={styles.images}>
            {images.map(({ position, imageUrl, caption }) => (
              <Figure key={position} imageUrl={imageUrl} caption={caption} />
            ))}
          </div>
        )}
      </section>

      {stages.length > 0 && (
        <section className={styles.section} aria-labelledby="stages-title">
          <SectionTitle id="stages-title">{stagesTitle}</SectionTitle>
          <ol className={styles.stages}>
            {stages.map((stage, i) => (
              <li key={stage.position} className={styles.stage}>
                <BenefitCard
                  badge={stage.badge}
                  title={stage.title}
                  description={stage.description}
                  tone={i % 2 === 0 ? 'light' : 'dark'}
                />
              </li>
            ))}
          </ol>
        </section>
      )}

      <section className={styles.section} aria-labelledby="prices-title">
        <SectionTitle id="prices-title">{pricesTitle}</SectionTitle>
        {procedures.length > 0 ? (
          <div className={styles.prices}>
            <PriceTable items={procedures} labelledBy="prices-title" />
            {priceNote && <p className={styles.note}>{priceNote}</p>}
          </div>
        ) : (
          <StateMessage title="Ціни скоро з’являться" text="Вартість лікування уточнюйте в адміністратора." />
        )}
      </section>

      <section className={styles.section} aria-labelledby="service-doctors-title">
        <SectionTitle id="service-doctors-title">Лікарі цього напрямку</SectionTitle>
        <DoctorList status="success" data={{ items: doctors }} columns={2} showExperience />
      </section>
    </>
  );
}

function ServiceSkeleton() {
  return (
    <div className={styles.section} aria-label="Завантаження послуги">
      <Skeleton className={styles.skeletonTitle} />
      <Skeleton className={styles.skeletonText} />
      <div className={styles.images}>
        <Skeleton className={styles.skeletonImage} />
        <Skeleton className={styles.skeletonImage} />
      </div>
      <Skeleton className={styles.skeletonTitle} />
      <Skeleton className={styles.skeletonBlock} />
    </div>
  );
}

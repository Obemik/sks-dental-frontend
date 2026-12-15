import { useCallback } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getDoctor } from '../../api/doctors';
import Button from '../../component/ui/Button';
import Skeleton from '../../component/ui/Skeleton';
import StateMessage from '../../component/ui/StateMessage';
import { useAsync } from '../../hooks/useAsync';
import styles from './Doctor.module.css';

export default function DoctorPage() {
  const { slug } = useParams();
  return <Doctor key={slug} slug={slug} />;
}

function Doctor({ slug }) {
  const fetchDoctor = useCallback(() => getDoctor(slug), [slug]);
  const { status, data, error, retry } = useAsync(fetchDoctor);
  const notFound = status === 'error' && error?.response?.status === 404;

  return (
    <section className={`container ${styles.page}`} aria-busy={status === 'loading'}>
      <nav aria-label="Хлібні крихти">
        <ol className={styles.breadcrumbs}>
          <li><Link to="/" className={styles.link}>Головна</Link></li>
          <li aria-hidden="true">/</li>
          <li><Link to="/doctors" className={styles.link}>Наші лікарі</Link></li>
          {status === 'success' && (
            <>
              <li aria-hidden="true">/</li>
              <li aria-current="page">{data.fullName}</li>
            </>
          )}
        </ol>
      </nav>

      {status === 'loading' && (
        <div className={styles.profile}>
          <Skeleton className={styles.photo} />
          <div className={styles.info}>
            <Skeleton className={styles.skeletonName} />
            <Skeleton className={styles.skeletonText} />
          </div>
        </div>
      )}

      {notFound && (
        <StateMessage title="Лікаря не знайдено" text="Можливо, посилання застаріло. Перегляньте список наших лікарів." />
      )}

      {status === 'error' && !notFound && (
        <StateMessage
          title="Не вдалося завантажити інформацію про лікаря"
          text="Перевірте з’єднання з інтернетом і спробуйте ще раз."
          onRetry={retry}
        />
      )}

      {status === 'success' && (
        <div className={styles.profile}>
          <div className={styles.photo}>
            {data.photoUrl && <img src={data.photoUrl} alt={data.fullName} />}
          </div>
          <div className={styles.info}>
            <h1 className={styles.name}>{data.fullName}</h1>
            <p className={styles.position}>{data.position}</p>
            <p className={styles.note}>Детальна сторінка лікаря в розробці.</p>
          </div>
        </div>
      )}

      {status !== 'loading' && (
        <Button variant="secondary" to="/doctors">
          Усі лікарі
        </Button>
      )}
    </section>
  );
}

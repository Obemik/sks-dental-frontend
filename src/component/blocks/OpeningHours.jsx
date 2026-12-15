import { useId } from 'react';
import { useClinic } from '../../hooks/useClinic';
import Button from '../ui/Button';
import Skeleton from '../ui/Skeleton';
import styles from './OpeningHours.module.css';

export default function OpeningHours() {
  const titleId = useId();
  const { status, data, retry } = useClinic();

  return (
    <section className={styles.card} aria-labelledby={titleId} aria-busy={status === 'loading'}>
      <h2 id={titleId} className={styles.title}>
        Графік роботи
      </h2>
      {status === 'loading' && [1, 2, 3].map((row) => <Skeleton key={row} className={styles.skeleton} />)}
      {status === 'error' && (
        <>
          <p className={styles.text} role="alert">
            Не вдалося завантажити графік
          </p>
          <Button variant="outline" onClick={retry}>
            Спробувати ще
          </Button>
        </>
      )}
      {status === 'success' && data.hours.length === 0 && (
        <p className={styles.text}>Графік уточнюйте за телефоном</p>
      )}
      {status === 'success' && data.hours.length > 0 && (
        <dl className={styles.list}>
          {data.hours.map(({ days, time }) => (
            <div key={days} className={styles.row}>
              <dt className={styles.days}>{days}</dt>
              <dd className={styles.text}>{time}</dd>
            </div>
          ))}
        </dl>
      )}
    </section>
  );
}

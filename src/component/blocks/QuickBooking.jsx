import { useId } from 'react';
import { useDispatch } from 'react-redux';
import { clinic } from '../../data/clinic';
import { openBooking } from '../../store/bookingSlice';
import Button from '../ui/Button';
import styles from './QuickBooking.module.css';

export default function QuickBooking({ serviceId = null, className = '' }) {
  const dispatch = useDispatch();
  const titleId = useId();

  return (
    <aside className={`${styles.card} ${className}`} aria-labelledby={titleId}>
      <h2 id={titleId} className={styles.title}>
        Швидкий запис
      </h2>
      <p className={styles.address}>{clinic.address}</p>
      <a className={styles.phone} href={clinic.phoneHref}>
        {clinic.phone}
      </a>
      <Button fullWidth onClick={() => dispatch(openBooking({ serviceId }))}>
        Записатися на консультацію
      </Button>
    </aside>
  );
}

import { useDispatch } from 'react-redux';
import { openBooking } from '../../store/bookingSlice';
import Button from '../ui/Button';
import styles from './MilitaryBanner.module.css';

export default function MilitaryBanner() {
  const dispatch = useDispatch();

  return (
    <section className={styles.banner} aria-labelledby="military-title">
      <div className={styles.message}>
        <p className={styles.badge}>Соціальна ініціатива Dentist Clinic</p>
        <h2 id="military-title" className={styles.title}>
          Особлива турбота та позачерговий прийом для військових і ветеранів
        </h2>
        <p className={styles.text}>
          Надаємо першочерговий запис без очікування, безкоштовну 3D-діагностику та знижку 25% на всі
          види лікування та протезування за посвідченням УБД або військовим квитком.
        </p>
      </div>
      <Button variant="gold" onClick={() => dispatch(openBooking({ priority: true }))}>
        Записатися поза чергою
      </Button>
    </section>
  );
}

import Button from '../../../../component/ui/Button';
import styles from './Military.module.css';

export default function Military() {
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
      <Button variant="gold" href="#booking">Записатися поза чергою</Button>
    </section>
  );
}

import Button from '../../../../component/ui/Button';
import SectionTitle from '../../../../component/ui/SectionTitle';
import Skeleton from '../../../../component/ui/Skeleton';
import { patientsCount } from '../../../../data/home';
import { formatRating, plural } from '../../../../utils/format';
import styles from './About.module.css';

// stats: { status, data } з Home: той самий запит, що й для плашки в Hero
export default function About({ stats }) {
  const { status, data } = stats;
  const doctorsCount = data?.doctorsCount;

  const figures = [
    { value: `${patientsCount}+`, label: 'задоволених пацієнтів', fromApi: false },
    { value: status === 'success' ? formatRating(data.rating) : '—', label: 'рейтинг клініки', fromApi: true },
    {
      value: status === 'success' ? String(doctorsCount) : '—',
      // «4 лікарі», «5 лікарів», «1 лікар»: підпис узгоджується з числом з бази
      label: `${plural(doctorsCount ?? 4, ['лікар', 'лікарі', 'лікарів'])} в команді`,
      fromApi: true,
    },
  ];

  return (
    <section className={styles.section} aria-labelledby="about-title">
      <div className={styles.photo} />

      <div className={styles.content}>
        <SectionTitle id="about-title">Про клініку у Вінниці</SectionTitle>
        <p>
          У Dentist Clinic у Вінниці поєднуємо клінічну точність, увагу до естетики та делікатний догляд.
          Плануємо лікування індивідуально: від першої консультації до відновлення здорової усмішки.
        </p>
        <p>
          Пояснюємо кожен етап і погоджуємо план заздалегідь. Дбаємо, щоб під час кожного візиту ви
          почувалися спокійно та впевнено.
        </p>

        <dl className={styles.figures}>
          {figures.map(({ value, label, fromApi }) => (
            <div key={label} className={styles.figure}>
              <dt className={styles.label}>{label}</dt>
              <dd className={styles.value}>
                {fromApi && status === 'loading' ? <Skeleton className={styles.valueSkeleton} /> : value}
              </dd>
            </div>
          ))}
        </dl>

        <Button variant="outline" arrow to="/about">
          Більше про клініку
        </Button>
      </div>
    </section>
  );
}

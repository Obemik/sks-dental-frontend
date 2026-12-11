import SectionTitle from '../../../../component/ui/SectionTitle';
import { welcomeCards } from '../../../../data/home';
import styles from './Welcome.module.css';

export default function Welcome() {
  return (
    <section className={styles.section} aria-labelledby="welcome-title">
      <SectionTitle id="welcome-title">Вітаємо в Dentist Clinic</SectionTitle>
      <ul className={styles.grid}>
        {welcomeCards.map(({ badge, title, text }) => (
          <li key={title} className={styles.card}>
            <span className={styles.badge}>{badge}</span>
            <h3 className={styles.title}>{title}</h3>
            <p>{text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

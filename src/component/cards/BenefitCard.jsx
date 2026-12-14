import styles from './BenefitCard.module.css';

export default function BenefitCard({ badge, title, description, className = '' }) {
  return (
    <article className={`${styles.card} ${className}`}>
      <p className={styles.badge}>{badge}</p>
      <h3 className={styles.title}>{title}</h3>
      <p className={styles.text}>{description}</p>
    </article>
  );
}

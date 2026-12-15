import styles from './BenefitCard.module.css';

export default function BenefitCard({ badge, title, description, tone = 'mint', className = '' }) {
  return (
    <article className={`${styles.card} ${className}`}>
      {badge && <p className={`${styles.badge} ${styles[tone]}`}>{badge}</p>}
      <h3 className={styles.title}>{title}</h3>
      <p className={styles.text}>{description}</p>
    </article>
  );
}

import styles from './PasswordMeter.module.css';

const LEVELS = [
  { label: 'Слабкий', className: styles.weak },
  { label: 'Середній', className: styles.medium },
  { label: 'Добрий', className: styles.good },
  { label: 'Надійний', className: styles.strong },
];

export function passwordScore(password) {
  if (!password) return 0;
  let score = 0;
  if (password.length >= 8) score += 1;
  if (/[a-zа-яії]/.test(password) && /[A-ZА-ЯІЇЄҐ]/.test(password)) score += 1;
  if (/\d/.test(password)) score += 1;
  if (/[^\p{L}\d]/u.test(password)) score += 1;
  return Math.max(1, score);
}

export default function PasswordMeter({ password }) {
  const score = passwordScore(password);
  const level = LEVELS[score - 1];

  return (
    <div className={`${styles.meter} ${level.className}`}>
      <div className={styles.bars} aria-hidden="true">
        {LEVELS.map((item, index) => (
          <span key={item.label} className={index < score ? styles.filled : styles.bar} />
        ))}
      </div>
      <p className={styles.label} aria-live="polite">
        Надійність пароля: {level.label}
      </p>
    </div>
  );
}

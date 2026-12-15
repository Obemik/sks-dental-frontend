import { Link } from 'react-router-dom';
import Skeleton from '../ui/Skeleton';
import styles from './PageBanner.module.css';

export default function PageBanner({ image, variant = 'gradient', breadcrumbs, title, text, loading = false }) {
  return (
    <section className={styles.banner}>
      {image && (
        <div className={`${styles.backdrop} ${styles[variant]}`} aria-hidden="true">
          <div className={styles.shade} />
          <img className={styles.image} src={image} alt="" />
        </div>
      )}
      <div className={`container ${styles.content}`}>
        <nav aria-label="Хлібні крихти">
          <ol className={styles.breadcrumbs}>
            {breadcrumbs.map(({ label, to }, i) => (
              <li key={label} className={styles.crumb}>
                {i > 0 && <span aria-hidden="true">/</span>}
                {to ? (
                  <Link to={to} className={styles.link}>{label}</Link>
                ) : (
                  <span aria-current="page">{label}</span>
                )}
              </li>
            ))}
          </ol>
        </nav>
        {loading ? <Skeleton className={styles.skeleton} /> : <h1 className={styles.title}>{title}</h1>}
        {text && <p className={styles.text}>{text}</p>}
      </div>
    </section>
  );
}

import { Link } from 'react-router-dom';
import styles from './PageBanner.module.css';

export default function PageBanner({ image, breadcrumbs, title, text }) {
  return (
    <section className={styles.banner}>
      <div className={styles.backdrop} aria-hidden="true">
        <div className={styles.gradient} />
        <img className={styles.image} src={image} alt="" />
      </div>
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
        <h1 className={styles.title}>{title}</h1>
        {text && <p className={styles.text}>{text}</p>}
      </div>
    </section>
  );
}

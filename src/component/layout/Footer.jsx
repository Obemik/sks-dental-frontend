import { Link } from 'react-router-dom';
import { clinicName, navLinks } from '../../data/clinic';
import { useClinic } from '../../hooks/useClinic';
import { useServices } from '../../hooks/useServices';
import { ClinicPhone } from '../blocks/ClinicContact';
import Button from '../ui/Button';
import Logo from '../ui/Logo';
import Skeleton from '../ui/Skeleton';
import styles from './Footer.module.css';

export default function Footer() {
  const clinic = useClinic();
  const services = useServices();

  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.columns}>
          <div>
            <Logo />
            {clinic.data && <p className={styles.about}>{clinic.data.about}</p>}
          </div>

          <nav aria-label="Навігація у футері">
            <h2 className={styles.title}>Навігація</h2>
            <ul className={styles.list}>
              {navLinks.map(({ to, label }) => (
                <li key={to}>
                  <Link to={to}>{label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className={styles.title}>Наші послуги</h2>
            <ul className={styles.list}>
              {services.status === 'loading' &&
                Array.from({ length: 6 }, (_, i) => (
                  <li key={i}>
                    <Skeleton className={styles.skeleton} />
                  </li>
                ))}
              {services.items.map(({ slug, footerTitle }) => (
                <li key={slug}>
                  <Link to={`/services/${slug}`}>{footerTitle}</Link>
                </li>
              ))}
              {services.status !== 'loading' && services.items.length === 0 && (
                <li>
                  <Link to="/services">Усі послуги</Link>
                </li>
              )}
            </ul>
          </div>

          <div>
            <h2 className={styles.title}>Контакти</h2>
            {clinic.status === 'loading' && (
              <div className={styles.list}>
                {[1, 2, 3].map((row) => (
                  <Skeleton key={row} className={styles.skeleton} />
                ))}
              </div>
            )}
            {clinic.status === 'error' && (
              <div className={styles.error} role="alert">
                <p>Не вдалося завантажити контакти</p>
                <Button variant="gold" onClick={clinic.retry}>
                  Спробувати ще
                </Button>
              </div>
            )}
            {clinic.status === 'success' && (
              <ul className={styles.list}>
                <li>{clinic.data.address}</li>
                <li>
                  <ClinicPhone />
                </li>
                <li>{clinic.data.hoursShort}</li>
              </ul>
            )}
          </div>
        </div>

        <p className={styles.copyright}>
          © {new Date().getFullYear()} {clinicName}. Усі права захищені.
        </p>
      </div>
    </footer>
  );
}

import { Link } from 'react-router-dom';
import { clinic, navLinks } from '../../data/clinic';
import Logo from '../ui/Logo';
import styles from './Footer.module.css';

const footerServices = [
  'Імплантація зубів',
  'Лікування карієсу',
  'Професійна гігієна',
  'Протезування',
  'Естетична стоматологія',
];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.columns}>
          <div>
            <Logo />
            <p className={styles.about}>
              Стоматологічна клініка у Вінниці. Турбота про здоров’я вашої
              усмішки — від профілактики до відновлення зубів.
            </p>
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
              {footerServices.map((title) => (
                <li key={title}>
                  <Link to="/services">{title}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className={styles.title}>Контакти</h2>
            <ul className={styles.list}>
              <li>{clinic.address}</li>
              <li>
                <a href={clinic.phoneHref}>{clinic.phone}</a>
              </li>
              <li>{clinic.hours}</li>
            </ul>
          </div>
        </div>

        <p className={styles.copyright}>
          © {new Date().getFullYear()} {clinic.name}. Усі права захищені.
        </p>
      </div>
    </footer>
  );
}

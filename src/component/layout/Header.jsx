import { Link, NavLink } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { openBooking } from '../../store/bookingSlice';
import Button from '../ui/Button';
import styles from './Header.module.css';

const links = [
  { to: '/about', label: 'Про клініку' },
  { to: '/services', label: 'Послуги' },
  { to: '/doctors', label: 'Лікарі' },
  { to: '/prices', label: 'Ціни' },
  { to: '/contacts', label: 'Контакти' },
];

export default function Header() {
  const dispatch = useDispatch();

  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <Link to="/">SKS</Link>

        <nav className={styles.nav}>
          {links.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                isActive ? `${styles.link} ${styles.active}` : styles.link
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>

        <Button onClick={() => dispatch(openBooking())}>Записатися</Button>
      </div>
    </header>
  );
}
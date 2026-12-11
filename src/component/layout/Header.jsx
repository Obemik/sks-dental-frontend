import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { openBooking } from '../../store/bookingSlice';
import { clinic, navLinks } from '../../data/clinic';
import Button from '../ui/Button';
import Logo from '../ui/Logo';
import styles from './Header.module.css';

export default function Header() {
  const dispatch = useDispatch();
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <Logo onClick={closeMenu} />

        <nav
          id="main-nav"
          className={menuOpen ? `${styles.nav} ${styles.navOpen}` : styles.nav}
          aria-label="Основна навігація"
        >
          {navLinks.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              onClick={closeMenu}
              className={({ isActive }) =>
                isActive ? `${styles.link} ${styles.active}` : styles.link
              }
            >
              {label}
            </NavLink>
          ))}
          <a className={styles.menuPhone} href={clinic.phoneHref}>
            {clinic.phone}
          </a>
        </nav>

        <div className={styles.actions}>
          <a className={styles.phone} href={clinic.phoneHref}>
            {clinic.phone}
          </a>
          <Button className={styles.book} onClick={() => dispatch(openBooking())}>
            Записатися
          </Button>
          <button
            type="button"
            className={styles.burger}
            aria-label={menuOpen ? 'Закрити меню' : 'Відкрити меню'}
            aria-expanded={menuOpen}
            aria-controls="main-nav"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d={menuOpen ? 'M6 6l12 12M18 6 6 18' : 'M4 7h16M4 12h16M4 17h16'}
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}


import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { aboutLinks, navLinks } from '../../data/clinic';
import userAdd from '../../data/img/icons/user-add.svg';
import { useServices } from '../../hooks/useServices';
import { ClinicPhone } from '../blocks/ClinicContact';
import Button from '../ui/Button';
import Logo from '../ui/Logo';
import NavDropdown from './NavDropdown';
import styles from './Header.module.css';

export default function Header({ onLoginClick }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { items: services } = useServices();

  const closeMenu = () => setMenuOpen(false);

  const menus = {
    about: aboutLinks,
    services: services.length
      ? services.map(({ slug, menuTitle }) => ({
          to: `/services/${slug}`,
          label: menuTitle,
        }))
      : [{ to: '/services', label: 'Усі послуги' }],
  };

  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <Logo onClick={closeMenu} />

        <nav
          id="main-nav"
          className={
            menuOpen
              ? `${styles.nav} ${styles.navOpen}`
              : styles.nav
          }
          aria-label="Основна навігація"
        >
          {navLinks.map(({ to, label, menu }) =>
            menu ? (
              <NavDropdown
                key={to}
                label={label}
                to={to}
                items={menus[menu]}
                wide={menu === 'about'}
                onNavigate={closeMenu}
              />
            ) : (
              <NavLink
                key={to}
                to={to}
                end={to === '/'}
                onClick={closeMenu}
                className={({ isActive }) =>
                  isActive
                    ? `${styles.link} ${styles.active}`
                    : styles.link
                }
              >
                {label}
              </NavLink>
            ),
          )}

          <ClinicPhone className={styles.menuPhone} />
          <button
            type="button"
            className={`${styles.link} ${styles.menuLogin}`}
            onClick={() => {
              closeMenu();
              onLoginClick?.();
            }}
          >
            Увійти
          </button>
        </nav>

        <div className={styles.actions}>
          <ClinicPhone className={styles.phone} />

          <button
            type="button"
            className={styles.login}
            onClick={() => {
              closeMenu();
              onLoginClick?.();
            }}
          >
            <img
              src={userAdd}
              alt=""
              width="24"
              height="24"
            />
            Увійти
          </button>

          <Button
            className={styles.book}
            to="/#booking"
            onClick={closeMenu}
          >
            Записатися
          </Button>

          <button
            type="button"
            className={styles.burger}
            aria-label={
              menuOpen ? 'Закрити меню' : 'Відкрити меню'
            }
            aria-expanded={menuOpen}
            aria-controls="main-nav"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <path
                d={
                  menuOpen
                    ? 'M6 6l12 12M18 6 6 18'
                    : 'M4 7h16M4 12h16M4 17h16'
                }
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

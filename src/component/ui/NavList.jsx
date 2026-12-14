import { NavLink } from 'react-router-dom';
import styles from './NavList.module.css';

export default function NavList({ items, variant = 'services', activeValue, onSelect, label, className = '' }) {
  return (
    <nav className={`${styles.root} ${styles[variant]} ${className}`} aria-label={label}>
      <ul className={styles.list}>
        {items.map((item) => {
          const key = item.to ?? item.value;
          if (item.to) {
            return (
              <li key={key}>
                <NavLink
                  to={item.to}
                  end
                  className={({ isActive }) => (isActive ? `${styles.item} ${styles.active}` : styles.item)}
                >
                  {item.label}
                </NavLink>
              </li>
            );
          }
          const active = item.value === activeValue;
          return (
            <li key={key}>
              <button
                type="button"
                className={active ? `${styles.item} ${styles.active}` : styles.item}
                aria-current={active ? 'true' : undefined}
                onClick={() => onSelect?.(item.value)}
              >
                {item.label}
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

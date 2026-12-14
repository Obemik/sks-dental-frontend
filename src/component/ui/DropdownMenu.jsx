import { NavLink } from 'react-router-dom';
import Icon from './Icon';
import styles from './DropdownMenu.module.css';

export function DropdownItem({ to, onClick, children, className = '' }) {
  const content = (
    <>
      <span className={styles.label}>{children}</span>
      <Icon name="arrow-right" className={styles.arrow} />
    </>
  );

  if (to) {
    return (
      <NavLink to={to} end className={`${styles.item} ${className}`} onClick={onClick}>
        {content}
      </NavLink>
    );
  }
  return (
    <button type="button" className={`${styles.item} ${className}`} onClick={onClick}>
      {content}
    </button>
  );
}

export default function DropdownMenu({ id, items, onSelect, className = '' }) {
  return (
    <ul id={id} className={`${styles.menu} ${className}`}>
      {items.map((item) => (
        <li key={item.to ?? item.value ?? item.label}>
          <DropdownItem
            to={item.to}
            onClick={() => {
              item.onClick?.();
              onSelect?.(item);
            }}
          >
            {item.label}
          </DropdownItem>
        </li>
      ))}
    </ul>
  );
}

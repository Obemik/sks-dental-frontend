import { useEffect, useId, useRef, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import arrowDown from '../../data/img/arrow-down.svg';
import arrowRight from '../../data/img/arrow-right.svg';
import styles from './NavDropdown.module.css';

export default function NavDropdown({ label, items, wide = false, onNavigate }) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);
  const menuId = useId();
  const { pathname } = useLocation();
  const isActive = items.some(({ to }) => pathname === to || pathname.startsWith(`${to}/`));

  useEffect(() => {
    if (!open) return undefined;

    const handlePointer = (event) => {
      if (!rootRef.current?.contains(event.target)) setOpen(false);
    };
    const handleKey = (event) => {
      if (event.key === 'Escape') {
        setOpen(false);
        rootRef.current?.querySelector('button')?.focus();
      }
    };

    document.addEventListener('pointerdown', handlePointer);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('pointerdown', handlePointer);
      document.removeEventListener('keydown', handleKey);
    };
  }, [open]);

  const close = () => {
    setOpen(false);
    onNavigate?.();
  };

  return (
    <div className={styles.root} ref={rootRef}>
      <button
        type="button"
        className={isActive ? `${styles.trigger} ${styles.active}` : styles.trigger}
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setOpen((value) => !value)}
      >
        {label}
        <img
          className={open ? `${styles.chevron} ${styles.chevronOpen}` : styles.chevron}
          src={arrowDown}
          alt=""
          width="12"
          height="12"
        />
      </button>

      {open && (
        <ul id={menuId} className={wide ? `${styles.menu} ${styles.wide}` : styles.menu}>
          {items.map(({ to, label: itemLabel }) => (
            <li key={to}>
              <NavLink to={to} end className={styles.item} onClick={close}>
                <span className={styles.itemLabel}>{itemLabel}</span>
                <img className={styles.itemArrow} src={arrowRight} alt="" width="24" height="24" />
              </NavLink>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

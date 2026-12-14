import { useCallback, useId, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import useDismiss from '../../hooks/useDismiss';
import DropdownMenu from '../ui/DropdownMenu';
import Icon from '../ui/Icon';
import styles from './NavDropdown.module.css';

export default function NavDropdown({ label, items, wide = false, onNavigate }) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);
  const triggerRef = useRef(null);
  const menuId = useId();
  const { pathname } = useLocation();
  const isActive = items.some(({ to }) => pathname === to || pathname.startsWith(`${to}/`));

  const dismiss = useCallback((reason) => {
    setOpen(false);
    if (reason === 'escape') triggerRef.current?.focus();
  }, []);
  useDismiss(rootRef, open, dismiss);

  const close = () => {
    setOpen(false);
    onNavigate?.();
  };

  return (
    <div className={styles.root} ref={rootRef}>
      <button
        ref={triggerRef}
        type="button"
        className={isActive ? `${styles.trigger} ${styles.active}` : styles.trigger}
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setOpen((value) => !value)}
      >
        {label}
        <Icon
          name="chevron-down"
          size={12}
          className={open ? `${styles.chevron} ${styles.chevronOpen}` : styles.chevron}
        />
      </button>

      {open && (
        <DropdownMenu
          id={menuId}
          items={items}
          onSelect={close}
          className={wide ? `${styles.menu} ${styles.wide}` : styles.menu}
        />
      )}
    </div>
  );
}

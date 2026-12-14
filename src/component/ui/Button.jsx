import { Link } from 'react-router-dom';
import arrowDark from '../../data/img/arrow-right.svg';
import arrowLight from '../../data/img/arrow-right-white.svg';
import styles from './Button.module.css';

export default function Button({
  variant = 'primary',
  size = 'md',
  arrow = false,
  fullWidth = false,
  to,
  href,
  type = 'button',
  className = '',
  children,
  ...props
}) {
  const classes = [
    styles.button,
    styles[variant],
    styles[size],
    fullWidth && styles.fullWidth,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const content = (
    <>
      {children}
      {arrow && (
        <img
          className={styles.arrow}
          src={variant === 'primary' ? arrowLight : arrowDark}
          alt=""
          width="24"
          height="24"
        />
      )}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {content}
      </Link>
    );
  }
  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {content}
      </a>
    );
  }
  return (
    <button type={type} className={classes} {...props}>
      {content}
    </button>
  );
}

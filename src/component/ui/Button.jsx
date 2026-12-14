import { Link } from 'react-router-dom';
import Icon from './Icon';
import styles from './Button.module.css';

const variantClass = { outline: 'secondary', link: 'ghost' };

export default function Button({
  variant = 'primary',
  size = 'md',
  arrow = false,
  icon,
  fullWidth = false,
  disabled = false,
  to,
  href,
  type = 'button',
  className = '',
  children,
  ...props
}) {
  const classes = [
    styles.button,
    styles[variantClass[variant] ?? variant],
    styles[`${variantClass[variant] ?? variant}-${size}`],
    fullWidth && styles.fullWidth,
    disabled && styles.disabled,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const content = (
    <>
      {icon && <Icon name={icon} />}
      {children}
      {arrow && <Icon name="arrow-right" />}
    </>
  );

  if ((to || href) && disabled) {
    return (
      <span className={classes} aria-disabled="true" {...props}>
        {content}
      </span>
    );
  }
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
    <button type={type} className={classes} disabled={disabled} {...props}>
      {content}
    </button>
  );
}

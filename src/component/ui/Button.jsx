import { Link } from 'react-router-dom';
import styles from './Button.module.css';

// У макеті стрілка — символ «→» шрифтом Montserrat 500 20px. У Fontsource-версії Montserrat
// цього символу немає, браузер брав системний шрифт (на Windows і macOS різний), тому
// малюємо стрілку SVG за формою гліфа Montserrat у тому самому блоці 20×20.
function ArrowIcon() {
  return (
    <svg className={styles.arrow} viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M4.5 10h10.5M11 6.25 14.75 10 11 13.75" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

// variant: 'primary' | 'secondary' | 'outline' | 'gold' | 'link'
// size: 'md' (48px, більшість кнопок) | 'lg' (52px, кнопки Hero)
// to → посилання React Router, href → звичайне посилання (якір, tel:), інакше <button>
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
      {arrow && <ArrowIcon />}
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

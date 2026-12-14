import Icon from './Icon';
import styles from './IconButtons.module.css';

const join = (...classes) => classes.filter(Boolean).join(' ');

export function FloatingButton({ icon = 'plus', label, shape = 'circle', className = '', ...props }) {
  return (
    <button type="button" className={join(styles.fab, styles[shape], className)} aria-label={label} {...props}>
      <Icon name={icon} size={28} />
    </button>
  );
}

export function IconToggle({ icon = 'sort', label, pressed = false, onChange, className = '', ...props }) {
  return (
    <button
      type="button"
      className={join(styles.iconToggle, pressed && styles.pressed, className)}
      aria-label={label}
      aria-pressed={pressed}
      onClick={() => onChange?.(!pressed)}
      {...props}
    >
      <Icon name={icon} size={24} />
    </button>
  );
}

export function HeartToggle({ liked = false, onChange, label = 'Додати в обране', className = '', ...props }) {
  return (
    <button
      type="button"
      className={join(styles.heart, liked && styles.liked, className)}
      aria-label={label}
      aria-pressed={liked}
      onClick={() => onChange?.(!liked)}
      {...props}
    >
      <Icon name={liked ? 'heart-filled' : 'heart'} size={24} />
    </button>
  );
}

const NETWORKS = {
  facebook: 'Facebook',
  twitter: 'Twitter',
  linkedin: 'LinkedIn',
};

export function SocialButton({ network, filled = false, href, className = '', children }) {
  const label = children ?? NETWORKS[network];
  return (
    <a
      className={join(styles.social, filled && styles.filled, styles[network], className)}
      href={href}
      target="_blank"
      rel="noreferrer"
    >
      <Icon name={network} size={20} />
      <span>{label}</span>
    </a>
  );
}

export function CommandButton({ icon = 'cart', tone = 'white', className = '', children, ...props }) {
  return (
    <button type="button" className={join(styles.command, styles[`tone-${tone}`], className)} {...props}>
      <Icon name={icon} size={24} />
      <span>{children}</span>
    </button>
  );
}

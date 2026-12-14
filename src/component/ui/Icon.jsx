import styles from './Icon.module.css';

const sources = import.meta.glob('../../data/img/icons/*.svg', {
  eager: true,
  query: '?url',
  import: 'default',
});

const icons = Object.fromEntries(
  Object.entries(sources).map(([path, url]) => [path.split('/').pop().replace('.svg', ''), url]),
);

export const iconNames = Object.keys(icons);

export default function Icon({ name, size = 24, width, height, className = '', label }) {
  const src = icons[name];
  if (!src) return null;

  return (
    <span
      className={`${styles.icon} ${className}`}
      style={{ '--icon-src': `url("${src}")`, width: width ?? size, height: height ?? size }}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    />
  );
}

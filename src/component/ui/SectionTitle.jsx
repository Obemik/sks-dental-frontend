import styles from './SectionTitle.module.css';

// H2 секції за макетом: Montserrat 700 32/1.3, Primary 300
export default function SectionTitle({ as: Tag = 'h2', className = '', ...props }) {
  return <Tag className={`${styles.title} ${className}`} {...props} />;
}

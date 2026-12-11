import styles from './SectionTitle.module.css';

export default function SectionTitle({ as: Tag = 'h2', className = '', ...props }) {
  return <Tag className={`${styles.title} ${className}`} {...props} />;
}

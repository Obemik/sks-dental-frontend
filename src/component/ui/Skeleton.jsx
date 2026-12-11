import styles from './Skeleton.module.css';

// Сірий блок-заглушка на час завантаження. Розміри задає батьківський CSS через className,
// щоб скелетон мав ті самі габарити, що й готовий елемент, і сторінка не «стрибала».
export default function Skeleton({ className = '' }) {
  return <span className={`${styles.skeleton} ${className}`} aria-hidden="true" />;
}

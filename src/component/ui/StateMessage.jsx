import Button from './Button';
import styles from './StateMessage.module.css';

// Стани empty і error для блоків з даними. Макетів цих станів поки немає,
// тому стиль нейтральний: м'ятна плашка в розмір сітки карток.
// onRetry є → показуємо кнопку «Спробувати ще» (стан error).
export default function StateMessage({ title, text, onRetry }) {
  return (
    <div className={styles.box} role={onRetry ? 'alert' : 'status'}>
      <p className={styles.title}>{title}</p>
      {text && <p className={styles.text}>{text}</p>}
      {onRetry && (
        <Button variant="outline" onClick={onRetry}>
          Спробувати ще
        </Button>
      )}
    </div>
  );
}

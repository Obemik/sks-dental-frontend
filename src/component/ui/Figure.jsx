import Icon from './Icon';
import styles from './Figure.module.css';

export default function Figure({ imageUrl, caption }) {
  if (!imageUrl) {
    return (
      <div className={`${styles.photo} ${styles.placeholder}`}>
        <Icon name="image" size={32} className={styles.icon} />
        <p>{caption}</p>
      </div>
    );
  }

  return (
    <figure className={styles.figure}>
      <img className={styles.photo} src={imageUrl} alt="" />
      {caption && <figcaption className={styles.caption}>{caption}</figcaption>}
    </figure>
  );
}

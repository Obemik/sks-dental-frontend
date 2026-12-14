import AddonInput from './AddonInput';
import Icon from './Icon';
import styles from './Field.module.css';

export default function SearchInput({ placeholder = 'Пошук', ...props }) {
  return (
    <AddonInput
      type="search"
      placeholder={placeholder}
      start={
        <span className={styles.addon}>
          <Icon name="search" size={20} />
        </span>
      }
      {...props}
    />
  );
}

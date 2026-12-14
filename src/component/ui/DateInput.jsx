import { useRef } from 'react';
import AddonInput from './AddonInput';
import Icon from './Icon';
import fieldStyles from './Field.module.css';
import styles from './DateInput.module.css';

export default function DateInput({ disabled, className = '', ...props }) {
  const inputRef = useRef(null);

  const openPicker = () => {
    const input = inputRef.current;
    if (!input) return;
    try {
      input.showPicker();
    } catch {
      input.focus();
    }
  };

  return (
    <AddonInput
      ref={inputRef}
      type="date"
      disabled={disabled}
      className={`${styles.date} ${className}`}
      end={
        <button
          type="button"
          className={fieldStyles.addon}
          aria-label="Відкрити календар"
          disabled={disabled}
          onClick={openPicker}
        >
          <Icon name="calendar-blank" size={24} />
        </button>
      }
      {...props}
    />
  );
}

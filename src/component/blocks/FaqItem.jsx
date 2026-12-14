import { useId, useState } from 'react';
import plusIcon from '../../data/img/ui/faq-plus.svg';
import styles from './FaqItem.module.css';

export default function FaqItem({ question, answer, defaultOpen = false, className = '' }) {
  const [open, setOpen] = useState(defaultOpen);
  const answerId = useId();

  return (
    <div className={`${styles.item} ${className}`}>
      <h3 className={styles.heading}>
        <button
          type="button"
          className={styles.question}
          aria-expanded={open}
          aria-controls={answerId}
          onClick={() => setOpen((value) => !value)}
        >
          <span className={styles.text}>{question}</span>
          {open ? (
            <span className={styles.minus} aria-hidden="true" />
          ) : (
            <img className={styles.icon} src={plusIcon} alt="" width="50" height="50" />
          )}
        </button>
      </h3>
      <div id={answerId} className={styles.answer} hidden={!open}>
        {answer}
      </div>
    </div>
  );
}

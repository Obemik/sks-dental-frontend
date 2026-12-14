import { useId } from 'react';
import cariesIcon from '../../data/img/ui/tooth-caries.svg';
import defaultIcon from '../../data/img/ui/tooth-default.svg';
import implantIcon from '../../data/img/ui/tooth-implant.svg';
import treatedIcon from '../../data/img/ui/tooth-treated.svg';
import styles from './DentalChart.module.css';

export const TOOTH_STATES = ['healthy', 'caries', 'treated', 'implant'];

const STATE_META = {
  healthy: { label: 'Здоровий', icon: defaultIcon },
  caries: { label: 'Потребує лікування', icon: cariesIcon },
  treated: { label: 'Проліковано', icon: treatedIcon },
  implant: { label: 'Імплант', icon: implantIcon },
};

const range = (quadrant, reverse) => {
  const teeth = Array.from({ length: 8 }, (_, index) => `${quadrant}.${index + 1}`);
  return reverse ? teeth.reverse() : teeth;
};

const JAWS = [
  { label: 'Верхня щелепа', left: range(1, true), right: range(2, false) },
  { label: 'Нижня щелепа', left: range(4, true), right: range(3, false) },
];

export const nextToothState = (state = 'healthy') =>
  TOOTH_STATES[(TOOTH_STATES.indexOf(state) + 1) % TOOTH_STATES.length];

function Tooth({ number, state, onClick, readOnly }) {
  const meta = STATE_META[state] ?? STATE_META.healthy;
  return (
    <button
      type="button"
      className={styles.tooth}
      aria-label={`Зуб ${number}: ${meta.label}`}
      disabled={readOnly}
      onClick={() => onClick(number)}
    >
      <img className={styles.toothIcon} src={meta.icon} alt="" width="26" height="26" />
      <span className={styles.toothNumber}>{number}</span>
    </button>
  );
}

export default function DentalChart({ teeth = {}, onChange, readOnly = false, className = '' }) {
  const titleId = useId();

  const handleClick = (number) => {
    onChange?.(number, nextToothState(teeth[number]));
  };

  const renderQuadrant = (numbers) => (
    <div className={styles.quadrant}>
      {numbers.map((number) => (
        <Tooth key={number} number={number} state={teeth[number]} onClick={handleClick} readOnly={readOnly} />
      ))}
    </div>
  );

  return (
    <section className={`${styles.chart} ${className}`} aria-labelledby={titleId}>
      <header className={styles.header}>
        <h3 id={titleId} className={styles.title}>
          Зубна формула
        </h3>
        {!readOnly && <p className={styles.hint}>Натисніть на зуб, щоб змінити стан</p>}
      </header>

      <div className={styles.jaws}>
        {JAWS.map((jaw) => (
          <div key={jaw.label} className={styles.jaw}>
            <p className={styles.jawLabel}>{jaw.label}</p>
            <div className={styles.row}>
              {renderQuadrant(jaw.left)}
              <span className={styles.divider} aria-hidden="true" />
              {renderQuadrant(jaw.right)}
            </div>
          </div>
        ))}
      </div>

      <ul className={styles.legend}>
        {TOOTH_STATES.map((state) => (
          <li key={state} className={styles.legendItem}>
            <span className={`${styles.swatch} ${styles[state]}`} aria-hidden="true" />
            {STATE_META[state].label}
          </li>
        ))}
      </ul>
    </section>
  );
}

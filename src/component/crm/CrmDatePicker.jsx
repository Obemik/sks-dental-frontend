import { useState } from 'react';
import Icon from '../ui/Icon';
import styles from './CrmDatePicker.module.css';

const WEEKDAYS = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Нд'];
const MONTHS = [
  'Січень',
  'Лютий',
  'Березень',
  'Квітень',
  'Травень',
  'Червень',
  'Липень',
  'Серпень',
  'Вересень',
  'Жовтень',
  'Листопад',
  'Грудень',
];

export const toDateKey = (date) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;

function buildWeeks(year, month) {
  const first = new Date(year, month, 1);
  const offset = (first.getDay() + 6) % 7;
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cells = [
    ...Array.from({ length: offset }, () => null),
    ...Array.from({ length: daysInMonth }, (_, index) => new Date(year, month, index + 1)),
  ];
  while (cells.length % 7) cells.push(null);
  return Array.from({ length: cells.length / 7 }, (_, index) => cells.slice(index * 7, index * 7 + 7));
}

export default function CrmDatePicker({ value, onChange, visitDates = [], className = '' }) {
  const initial = value ?? new Date();
  const [view, setView] = useState({ year: initial.getFullYear(), month: initial.getMonth() });
  const selectedKey = value ? toDateKey(value) : null;
  const todayKey = toDateKey(new Date());
  const visits = new Set(visitDates);

  const shift = (step) => {
    setView(({ year, month }) => {
      const date = new Date(year, month + step, 1);
      return { year: date.getFullYear(), month: date.getMonth() };
    });
  };

  const weeks = buildWeeks(view.year, view.month);
  const monthLabel = `${MONTHS[view.month]} ${view.year}`;

  return (
    <div className={`${styles.picker} ${className}`}>
      <div className={styles.nav}>
        <button type="button" className={styles.navButton} aria-label="Попередній місяць" onClick={() => shift(-1)}>
          <Icon name="chevron-left-16" size={16} />
        </button>
        <p className={styles.month} aria-live="polite">
          {monthLabel}
        </p>
        <button type="button" className={styles.navButton} aria-label="Наступний місяць" onClick={() => shift(1)}>
          <Icon name="chevron-right-16" size={16} />
        </button>
      </div>

      <table className={styles.grid} aria-label={monthLabel}>
        <thead>
          <tr>
            {WEEKDAYS.map((day) => (
              <th key={day} scope="col" className={styles.weekday}>
                {day}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {weeks.map((week, row) => (
            <tr key={row}>
              {week.map((date, column) => {
                if (!date) return <td key={column} />;
                const key = toDateKey(date);
                const selected = key === selectedKey;
                const classes = [styles.day, selected && styles.selected, key === todayKey && styles.today]
                  .filter(Boolean)
                  .join(' ');
                return (
                  <td key={column}>
                    <button
                      type="button"
                      className={classes}
                      aria-pressed={selected}
                      aria-label={`${date.getDate()} ${monthLabel}${visits.has(key) ? ', є записи' : ''}`}
                      onClick={() => onChange?.(date)}
                    >
                      {date.getDate()}
                      {visits.has(key) && <span className={styles.dot} aria-hidden="true" />}
                    </button>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

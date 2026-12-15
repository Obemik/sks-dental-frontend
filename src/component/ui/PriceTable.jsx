import { formatPrice } from '../../utils/format';
import styles from './PriceTable.module.css';

export default function PriceTable({ items, labelledBy }) {
  return (
    <div className={styles.wrapper}>
      <table className={styles.table} aria-labelledby={labelledBy}>
        <thead>
          <tr>
            <th scope="col">Послуга</th>
            <th scope="col" className={styles.price}>
              Вартість
            </th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <tr key={item.id}>
              <td>{item.title}</td>
              <td className={styles.price}>{formatPrice(item)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

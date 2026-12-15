import { Link } from 'react-router-dom';
import { clinicName } from '../../data/clinic';
import styles from './Logo.module.css';

export default function Logo(props) {
  return (
    <Link to="/" className={styles.logo} {...props}>
      <span className={styles.icon} aria-hidden="true" />
      {clinicName}
    </Link>
  );
}

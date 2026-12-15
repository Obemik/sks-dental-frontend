import { useClinic } from '../../hooks/useClinic';
import { phoneHref } from '../../utils/phone';
import Skeleton from '../ui/Skeleton';
import styles from './ClinicContact.module.css';

export function ClinicPhone({ className = '' }) {
  const { status, data } = useClinic();

  if (status === 'loading') {
    return (
      <span className={className}>
        <Skeleton className={styles.phone} />
      </span>
    );
  }
  if (!data) return null;
  return (
    <a className={className} href={phoneHref(data.phone)}>
      {data.phone}
    </a>
  );
}

export function ClinicAddress({ className = '' }) {
  const { status, data } = useClinic();

  if (status === 'loading') return <Skeleton className={styles.address} />;
  if (!data) return null;
  return <p className={className}>{data.address}</p>;
}

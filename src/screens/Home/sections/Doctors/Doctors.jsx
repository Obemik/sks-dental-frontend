import { getDoctors } from '../../../../api/doctors';
import DoctorList from '../../../../component/cards/DoctorList';
import SectionTitle from '../../../../component/ui/SectionTitle';
import { useAsync } from '../../../../hooks/useAsync';
import styles from './Doctors.module.css';

const LIMIT = 4;
const fetchFeatured = () => getDoctors({ featured: true, limit: LIMIT });

export default function Doctors() {
  const doctors = useAsync(fetchFeatured);

  return (
    <section className={styles.section} aria-labelledby="doctors-title">
      <SectionTitle id="doctors-title">Наші лікарі</SectionTitle>
      <DoctorList {...doctors} skeletons={LIMIT} />
    </section>
  );
}

import { getDoctors } from '../../api/doctors';
import MilitaryBanner from '../../component/blocks/MilitaryBanner';
import PageBanner from '../../component/blocks/PageBanner';
import DoctorList from '../../component/cards/DoctorList';
import SectionTitle from '../../component/ui/SectionTitle';
import banner from '../../data/img/doctors_banner.webp';
import { useAsync } from '../../hooks/useAsync';
import { fetchAllPages } from '../../utils/pagination.js';
import styles from './Doctors.module.css';

const SKELETONS = 8;
const fetchDoctors = () => fetchAllPages(getDoctors);

const breadcrumbs = [{ label: 'Головна', to: '/' }, { label: 'Наші лікарі' }];

export default function Doctors() {
  const doctors = useAsync(fetchDoctors);

  return (
    <>
      <PageBanner
        image={banner}
        breadcrumbs={breadcrumbs}
        title="Експерти сучасної стоматології"
        text="Сертифіковані стоматологи з багаторічним досвідом, які регулярно підвищують кваліфікацію в Україні та Європі й працюють за сучасними протоколами без болю."
      />
      <div className={`container ${styles.sections}`}>
        <section className={styles.team} aria-labelledby="doctors-title">
          <div className={styles.heading}>
            <SectionTitle id="doctors-title">Наші лікарі</SectionTitle>
            <p className={styles.intro}>Знайомтеся з командою, яка дбає про здоров’я вашої усмішки.</p>
          </div>
          <DoctorList {...doctors} skeletons={SKELETONS} showExperience />
        </section>
        <MilitaryBanner />
      </div>
    </>
  );
}

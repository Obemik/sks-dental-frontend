import { getStats } from '../../api/stats';
import { useAsync } from '../../hooks/useAsync';
import About from './sections/About/About';
import Booking from './sections/Booking/Booking';
import Doctors from './sections/Doctors/Doctors';
import Hero from './sections/Hero/Hero';
import Military from './sections/Military/Military';
import News from './sections/News/News';
import Reviews from './sections/Reviews/Reviews';
import Services from './sections/Services/Services';
import Welcome from './sections/Welcome/Welcome';
import styles from './Home.module.css';

// Порядок секцій як у макеті Home 1 (18:913). Специфікація: docs/design/home-spec.md
export default function Home() {
  // Рейтинг потрібен і в Hero, і в «Про клініку»: один запит на сторінку
  const stats = useAsync(getStats);

  return (
    <>
      <Hero stats={stats} />
      <div className={`container ${styles.sections}`}>
        <Welcome />
        <Services />
        <About stats={stats} />
        <Doctors />
        <Reviews />
        <Military />
        <Booking />
        <News />
      </div>
    </>
  );
}

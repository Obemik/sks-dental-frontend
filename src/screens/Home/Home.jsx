import { getStats } from '../../api/stats';
import { useAsync } from '../../hooks/useAsync';
import About from './sections/About/About';
import Booking from './sections/Booking/Booking';
import Doctors from './sections/Doctors/Doctors';
import Hero from './sections/Hero/Hero';
import MilitaryBanner from '../../component/blocks/MilitaryBanner';
import News from './sections/News/News';
import Reviews from './sections/Reviews/Reviews';
import Services from './sections/Services/Services';
import Welcome from './sections/Welcome/Welcome';
import styles from './Home.module.css';

export default function Home() {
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
        <MilitaryBanner />
        <Booking />
        <News />
      </div>
    </>
  );
}

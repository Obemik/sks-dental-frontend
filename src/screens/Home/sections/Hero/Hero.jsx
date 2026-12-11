import Button from '../../../../component/ui/Button';
import Skeleton from '../../../../component/ui/Skeleton';
import { patientsCount } from '../../../../data/home';
// Чистий фон з Figma (asset Hero Background, 1920×640). Background_mainpage.jpg містить
// уже «впечені» тексти й кнопки, тому як фон не підходить.
import background from '../../../../data/img/hero_background.jpg';
import star from '../../../../data/img/gold_star.svg';
import { formatRating } from '../../../../utils/format';
import styles from './Hero.module.css';

// Кнопки прокручують до секцій на цій же сторінці (#booking, #services).
// Звичайні якорі замість JS: працюють без скриптів, а плавність дає scroll-behavior у base.css.
export default function Hero({ stats }) {
  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <img className={styles.background} src={background} alt="" fetchPriority="high" />

      <div className={`container ${styles.inner}`}>
        <div className={styles.content}>
          <div className={styles.intro}>
            <p className={styles.badge}>Сучасна стоматологія у Вінниці</p>
            <h1 id="hero-title" className={styles.title}>
              Бездоганна <br />
              усмішка та <br />
              турбота без болю
            </h1>
          </div>
          <p className={styles.subtitle}>
            Точна 3D-діагностика, естетична реставрація та імплантація європейського рівня для всієї родини
          </p>
          <div className={styles.actions}>
            <Button size="lg" href="#booking">
              Записатися на прийом
            </Button>
            <Button size="lg" variant="outline" href="#services">
              Наші послуги
            </Button>
          </div>
        </div>

        {/* Якщо рейтинг не завантажився, плашку не показуємо: краще без неї, ніж з вигаданою цифрою */}
        {stats.status !== 'error' && (
          <div className={styles.rating}>
            <div className={styles.score}>
              {stats.status === 'loading' ? (
                <Skeleton className={styles.scoreSkeleton} />
              ) : (
                <span>{formatRating(stats.data.rating)}</span>
              )}
              <img src={star} alt="" width="31" height="30" />
            </div>
            <p className={styles.ratingText}>Понад {patientsCount} задоволених пацієнтів</p>
          </div>
        )}
      </div>
    </section>
  );
}

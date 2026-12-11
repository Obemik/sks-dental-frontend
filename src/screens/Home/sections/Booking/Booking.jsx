import { useState } from 'react';
import { createBookingRequest } from '../../../../api/booking';
import Button from '../../../../component/ui/Button';
import Input from '../../../../component/ui/Input';
import SectionTitle from '../../../../component/ui/SectionTitle';
import { clinic } from '../../../../data/clinic';
import { formatPhone, PHONE_PLACEHOLDER } from '../../../../utils/phone';
import { collectErrors, validateName, validatePhone } from '../../../../utils/validation';
import styles from './Booking.module.css';

function validate({ name, phone }) {
  return collectErrors({ name: validateName(name), phone: validatePhone(phone) });
}

const initialValues = { name: '', phone: '' };

// Стан форми: 'idle' | 'submitting' | 'success' | 'error'
export default function Booking() {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');

  const update = (field, value) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    // Помилку поля прибираємо, щойно користувач почав її виправляти
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
    if (status === 'error') setStatus('idle');
  };

  async function handleSubmit(event) {
    event.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    setStatus('submitting');
    try {
      await createBookingRequest({ name: values.name.trim(), phone: values.phone });
      setStatus('success');
      setValues(initialValues);
    } catch {
      setStatus('error');
    }
  }

  return (
    // id потрібен для кнопки «Записатися на прийом» у Hero
    <section id="booking" className={styles.section} aria-labelledby="booking-title">
      <SectionTitle id="booking-title">Запис на прийом</SectionTitle>

      <div className={styles.panel}>
        <div className={styles.info}>
          <p className={styles.lead}>Оберіть зручний час і залиште контакти.</p>
          <p>
            Координатор зв’яжеться з вами, щоб підтвердити візит. Обговоримо ваш запит і підберемо зручний
            час прийому.
          </p>
          <a className={styles.phone} href={clinic.phoneHref}>
            {clinic.phone}
          </a>
          <p>{clinic.address}</p>
        </div>

        {status === 'success' ? (
          <div className={styles.success} role="status">
            <p className={styles.successTitle}>Дякуємо! Заявку прийнято.</p>
            <p>Координатор зателефонує вам найближчим часом, щоб підтвердити дату й час візиту.</p>
            <Button variant="outline" onClick={() => setStatus('idle')}>
              Записати ще когось
            </Button>
          </div>
        ) : (
          <form className={styles.form} onSubmit={handleSubmit} noValidate>
            <Input
              label="Ваше ім'я"
              name="name"
              placeholder="Введіть ваше ім'я"
              autoComplete="name"
              maxLength={80}
              value={values.name}
              error={errors.name}
              onChange={(e) => update('name', e.target.value)}
            />
            <Input
              label="Номер телефону"
              name="phone"
              type="tel"
              inputMode="tel"
              placeholder={PHONE_PLACEHOLDER}
              autoComplete="tel"
              value={values.phone}
              error={errors.phone}
              onChange={(e) => update('phone', formatPhone(e.target.value))}
            />
            {status === 'error' && (
              <p className={styles.formError} role="alert">
                Не вдалося надіслати заявку. Спробуйте ще раз або зателефонуйте нам.
              </p>
            )}
            <Button type="submit" fullWidth disabled={status === 'submitting'}>
              {status === 'submitting' ? 'Надсилаємо…' : 'Записатися на прийом'}
            </Button>
          </form>
        )}
      </div>
    </section>
  );
}

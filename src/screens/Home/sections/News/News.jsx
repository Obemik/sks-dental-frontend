import { useState } from 'react';
import { subscribeToNews } from '../../../../api/newsletter';
import Button from '../../../../component/ui/Button';
import Input from '../../../../component/ui/Input';
import SectionTitle from '../../../../component/ui/SectionTitle';
import { formatPhone, PHONE_PLACEHOLDER } from '../../../../utils/phone';
import { collectErrors, validateEmail, validateName, validatePhone } from '../../../../utils/validation';
import styles from './News.module.css';

// Підписка на новини: верстка 1 в 1 з макета, перевірка полів і стан успіху.
// Розсилки немає в ТЗ, тому дані поки нікуди не відправляються (заглушка в api/newsletter.js).
// Ім'я та пошта обов'язкові, телефон необов'язковий: для розсилки достатньо пошти (наше рішення).
function validate({ name, email, phone }) {
  return collectErrors({
    name: validateName(name),
    email: validateEmail(email),
    phone: validatePhone(phone, { required: false }),
  });
}

const initialValues = { name: '', email: '', phone: '' };

// Стан форми: 'idle' | 'submitting' | 'success'
export default function News() {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');

  const update = (field, value) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  async function handleSubmit(event) {
    event.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    setStatus('submitting');
    await subscribeToNews({ name: values.name.trim(), email: values.email.trim(), phone: values.phone });
    setStatus('success');
    setValues(initialValues);
  }

  return (
    <section className={styles.section} aria-labelledby="news-title">
      <SectionTitle id="news-title">Новини та пропозиції</SectionTitle>
      <p>Поради з догляду, новини клініки та актуальні пропозиції — у зручній розсилці.</p>

      {status === 'success' ? (
        <div className={styles.success} role="status">
          <p className={styles.successTitle}>Дякуємо, ви підписані!</p>
          <p>Ми надсилатимемо новини клініки та актуальні пропозиції на вашу пошту.</p>
        </div>
      ) : (
        <form className={styles.form} onSubmit={handleSubmit} noValidate>
          <Input
            label="Ваше ім'я"
            name="news-name"
            placeholder="Введіть ваше ім'я"
            autoComplete="name"
            maxLength={80}
            value={values.name}
            error={errors.name}
            onChange={(e) => update('name', e.target.value)}
          />
          <Input
            label="Електронна пошта"
            name="news-email"
            type="email"
            inputMode="email"
            placeholder="name@example.com"
            autoComplete="email"
            maxLength={120}
            value={values.email}
            error={errors.email}
            onChange={(e) => update('email', e.target.value)}
          />
          <Input
            label="Телефон"
            name="news-phone"
            type="tel"
            inputMode="tel"
            placeholder={PHONE_PLACEHOLDER}
            autoComplete="tel"
            value={values.phone}
            error={errors.phone}
            onChange={(e) => update('phone', formatPhone(e.target.value))}
          />
          <div className={styles.submit}>
            <Button type="submit" fullWidth disabled={status === 'submitting'}>
              {status === 'submitting' ? 'Надсилаємо…' : 'Підписатися'}
            </Button>
          </div>
        </form>
      )}
    </section>
  );
}

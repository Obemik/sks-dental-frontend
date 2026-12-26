import { useId, useState } from 'react';
import { createBookingRequest } from '../../api/booking';
import { formatPhone, PHONE_PLACEHOLDER } from '../../utils/phone';
import { collectErrors, validateName, validatePhone } from '../../utils/validation';
import Button from '../ui/Button';
import Checkbox from '../ui/Checkbox';
import Input from '../ui/Input';
import Modal, { ModalClose } from '../ui/Modal';
import styles from './AppointmentModal.module.css';

const initialValues = { name: '', phone: '', military: false };

function AppointmentForm({ onClose, serviceId, doctorId, promo, priority, initialStatus, titleId }) {
  const [values, setValues] = useState({ ...initialValues, military: priority });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(initialStatus);

  const update = (field, value) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
    if (status === 'error') setStatus('idle');
  };

  async function handleSubmit(event) {
    event.preventDefault();
    if (status === 'submitting') return;
    const found = collectErrors({ name: validateName(values.name), phone: validatePhone(values.phone) });
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    setStatus('submitting');
    try {
      await createBookingRequest({
        name: values.name.trim(),
        phone: values.phone,
        military: values.military,
        serviceId: serviceId ?? undefined,
        doctorId: doctorId ?? undefined,
        promo: promo ?? undefined,
      });
      setStatus('success');
    } catch {
      setStatus('error');
    }
  }

  if (status === 'success') {
    return (
      <div className={`${styles.card} ${styles.success}`}>
        <ModalClose className={styles.successClose} onClick={onClose} />
        <span className={styles.successIcon} aria-hidden="true">
          ✓
        </span>
        <h2 id={titleId} className={styles.title}>
          Дякуємо! Заявку прийнято
        </h2>
        <p className={styles.text}>
          Адміністратор Dentist Clinic зателефонує вам протягом 10 хвилин, щоб підтвердити зручний час візиту
        </p>
        <Button fullWidth onClick={onClose}>
          Зрозуміло
        </Button>
      </div>
    );
  }

  const tone = priority ? 'gold' : undefined;
  const cardClass = [styles.card, priority && styles.priority, promo && styles.promo].filter(Boolean).join(' ');

  return (
    <form className={cardClass} onSubmit={handleSubmit} noValidate>
      <div className={styles.heading}>
        <h2 id={titleId} className={styles.title}>
          {priority ? 'Пріоритетний запис' : 'Запис на прийом'}
        </h2>
        {!priority && <ModalClose onClick={onClose} />}
      </div>
      <p className={styles.text}>
        {priority
          ? 'Залиште контакти — адміністратор узгодить пріоритетний час прийому та необхідний супровід.'
          : 'Залиште контакти — адміністратор зв’яжеться з вами протягом 10 хвилин та підбере зручний час.'}
      </p>
      {promo && <p className={styles.promoBanner}>🎁 Обрана акція: {promo}</p>}
      <Input
        label="Ваше ім'я"
        name="name"
        placeholder="Введіть ваше ім'я"
        autoComplete="name"
        maxLength={80}
        tone={tone}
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
        tone={tone}
        value={values.phone}
        error={errors.phone}
        onChange={(e) => update('phone', formatPhone(e.target.value))}
      />
      <Checkbox
        appearance="outlined"
        tone={tone}
        label="Я військовослужбовець / ветеран (позачерговий запис та знижка)"
        checked={values.military}
        onChange={(e) => update('military', e.target.checked)}
      />
      {status === 'error' && (
        <p className={styles.formError} role="alert">
          Онлайн-запис поки недоступний. Зателефонуйте нам, щоб записатися на прийом.
        </p>
      )}
      <Button type="submit" variant={priority ? 'bronze' : 'primary'} fullWidth disabled={status === 'submitting'}>
        {status === 'submitting' ? 'Надсилаємо…' : priority ? 'Записатися поза чергою' : 'Підтвердити запис'}
      </Button>
    </form>
  );
}

export default function AppointmentModal({
  open,
  onClose,
  serviceId = null,
  doctorId = null,
  promo = null,
  priority = false,
  initialStatus = 'idle',
}) {
  const titleId = useId();

  return (
    <Modal open={open} onClose={onClose} labelledBy={titleId}>
      <AppointmentForm
        onClose={onClose}
        serviceId={serviceId}
        doctorId={doctorId}
        promo={promo}
        priority={priority}
        initialStatus={initialStatus}
        titleId={titleId}
      />
    </Modal>
  );
}

export { AppointmentForm };

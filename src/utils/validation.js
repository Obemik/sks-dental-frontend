import { isPhoneComplete } from './phone';

const NAME_RE = /^[\p{L}][\p{L}\s'’ʼ-]*$/u;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateName(name) {
  const trimmed = name.trim();
  if (!trimmed) return 'Введіть ваше ім’я';
  if (trimmed.length < 2 || !NAME_RE.test(trimmed)) return 'Ім’я має містити щонайменше 2 літери';
  return undefined;
}

export function validatePhone(phone, { required = true } = {}) {
  if (!phone) return required ? 'Введіть номер телефону' : undefined;
  if (!isPhoneComplete(phone)) return 'Номер має бути у форматі +38 (0XX) XXX-XX-XX';
  return undefined;
}

export function validateEmail(email) {
  const trimmed = email.trim();
  if (!trimmed) return 'Введіть електронну пошту';
  if (!EMAIL_RE.test(trimmed)) return 'Пошта має бути у форматі name@example.com';
  return undefined;
}

export function collectErrors(errors) {
  return Object.fromEntries(Object.entries(errors).filter(([, message]) => message));
}

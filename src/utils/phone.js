const MASK = '+38 (0__) ___-__-__';
export const PHONE_PLACEHOLDER = MASK;

export function phoneDigits(value) {
  let digits = value.replace(/\D/g, '');
  if (digits.startsWith('38')) digits = digits.slice(2);
  if (!digits) return '';
  if (!digits.startsWith('0')) digits = `0${digits}`;
  return digits.slice(0, 10);
}

export function formatPhone(value) {
  const digits = phoneDigits(value);
  if (!digits) return '';

  let i = 0;
  let result = '';
  for (const char of MASK) {
    if (i === digits.length) break;
    const isDigitSlot = char === '_' || (char === '0' && i === 0);
    if (isDigitSlot) {
      result += digits[i];
      i += 1;
    } else {
      result += char;
    }
  }
  return result;
}

export const isPhoneComplete = (value) => phoneDigits(value).length === 10;

export const phoneHref = (value) => `tel:${value.replace(/[^\d+]/g, '')}`;

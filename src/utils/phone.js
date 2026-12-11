// Український номер у форматі з макета: +38 (0XX) XXX-XX-XX.
// Працюємо з 10 цифрами національного номера (перша завжди 0).

const MASK = '+38 (0__) ___-__-__';
export const PHONE_PLACEHOLDER = MASK;

// «+380671234567», «0671234567», «671234567» → «0671234567»; лише код країни → ''
export function phoneDigits(value) {
  let digits = value.replace(/\D/g, '');
  if (digits.startsWith('38')) digits = digits.slice(2);
  if (!digits) return '';
  if (!digits.startsWith('0')) digits = `0${digits}`;
  return digits.slice(0, 10);
}

// Підставляє цифри в маску і обрізає її після останньої цифри,
// щоб Backspace стирав номер, а не впирався в незмінну частину маски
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

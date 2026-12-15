export function plural(n, [one, few, many]) {
  const mod10 = n % 10;
  const mod100 = n % 100;
  if (mod10 === 1 && mod100 !== 11) return one;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return few;
  return many;
}

export const formatRating = (rating) => (rating == null ? '—' : rating.toFixed(1));

export const formatYears = (years) => `${years} ${plural(years, ['рік', 'роки', 'років'])}`;

export function formatPrice({ price, priceFrom }) {
  const amount = `${price.toLocaleString('uk-UA')} грн`;
  return priceFrom ? `від ${amount}` : amount;
}

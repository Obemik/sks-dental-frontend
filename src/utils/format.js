// Українське відмінювання за числом: plural(4, ['лікар', 'лікарі', 'лікарів']) → 'лікарі'
export function plural(n, [one, few, many]) {
  const mod10 = n % 10;
  const mod100 = n % 100;
  if (mod10 === 1 && mod100 !== 11) return one;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return few;
  return many;
}

// 5 → «5.0», як у макеті (рейтинг завжди з одним знаком після крапки)
export const formatRating = (rating) => (rating == null ? '—' : rating.toFixed(1));

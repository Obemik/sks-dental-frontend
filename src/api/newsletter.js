export function subscribeToNews(data) {
  return new Promise((resolve) => {
    setTimeout(() => resolve({ ok: true, data }), 800);
  });
}

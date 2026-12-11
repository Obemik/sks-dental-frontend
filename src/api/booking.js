// ТИМЧАСОВО: API записів на прийом робить напарник, його ще немає в docs/API.md.
// Заглушка імітує відповідь сервера, щоб форма вже мала стани відправки, успіху й помилки.
// Коли з'явиться маршрут, замінити тіло на: client.post('/appointments', data).then((r) => r.data)
export function createBookingRequest(data) {
  return new Promise((resolve) => {
    setTimeout(() => resolve({ ok: true, data }), 800);
  });
}

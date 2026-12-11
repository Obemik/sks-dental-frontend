// ТИМЧАСОВО: розсилки немає в ТЗ і в docs/API.md, тому дані нікуди не відправляються.
// Заглушка імітує відповідь сервера, щоб форма підписки мала стани відправки й успіху.
// Коли з'явиться маршрут, замінити тіло на: client.post('/newsletter', data).then((r) => r.data)
export function subscribeToNews(data) {
  return new Promise((resolve) => {
    setTimeout(() => resolve({ ok: true, data }), 800);
  });
}

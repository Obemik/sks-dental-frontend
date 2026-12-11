export function createBookingRequest(data) {
  return new Promise((resolve) => {
    setTimeout(() => resolve({ ok: true, data }), 800);
  });
}

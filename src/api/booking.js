// Серверного маршруту ще немає: не підтверджуємо незбережені дані.
export async function createBookingRequest() {
  throw new Error('Онлайн-запис ще недоступний. Зателефонуйте до клініки.');
}

import axios from 'axios';

export const client = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8000/api',
  // Без таймауту при «завислому» сервері екран назавжди лишився б у стані loading
  timeout: 10_000,
});

// Повертаємо тільки тіло відповіді, щоб компоненти не знали про axios
export const get = (url, params) => client.get(url, { params }).then((res) => res.data);

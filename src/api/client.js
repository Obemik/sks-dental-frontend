import axios from 'axios';

export const client = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8000/api',
  timeout: 10_000,
});

export const get = (url, params) => client.get(url, { params }).then((res) => res.data);

import { get } from './client';

// Формат відповідей: docs/API.md
export const getServices = (params) => get('/services', params);
export const getService = (slug) => get(`/services/${encodeURIComponent(slug)}`);

import { get } from './client';

export const getServices = (params) => get('/services', params);
export const getService = (slug) => get(`/services/${encodeURIComponent(slug)}`);

import { get } from './client';

export const getDoctors = (params) => get('/doctors', params);
export const getDoctor = (slug) => get(`/doctors/${encodeURIComponent(slug)}`);

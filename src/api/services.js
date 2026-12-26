import { get } from './client';
import { fetchAllPages } from '../utils/pagination.js';

export const getServices = (params) => get('/services', params);
export const getAllServices = () => fetchAllPages(getServices);
export const getService = (slug) => get(`/services/${encodeURIComponent(slug)}`);

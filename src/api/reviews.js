import { get } from './client';

export const getReviews = (params) => get('/reviews', params);

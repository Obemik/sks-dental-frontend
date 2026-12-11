import { configureStore } from '@reduxjs/toolkit';
import servicesReducer from './servicesSlice';
import bookingReducer from './bookingSlice';

export const store = configureStore({
  reducer: {
    services: servicesReducer,
    booking: bookingReducer,
  },
});
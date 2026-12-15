import { configureStore } from '@reduxjs/toolkit';
import servicesReducer from './servicesSlice';
import bookingReducer from './bookingSlice';
import clinicReducer from './clinicSlice';

export const store = configureStore({
  reducer: {
    services: servicesReducer,
    booking: bookingReducer,
    clinic: clinicReducer,
  },
});
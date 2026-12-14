import { createSlice } from '@reduxjs/toolkit';

const initialState = { isOpen: false, serviceId: null, doctorId: null, promo: null, priority: false };

const bookingSlice = createSlice({
  name: 'booking',
  initialState,
  reducers: {
    openBooking: (state, action) => ({
      ...initialState,
      ...action.payload,
      isOpen: true,
    }),
    closeBooking: () => initialState,
  },
});

export const { openBooking, closeBooking } = bookingSlice.actions;
export default bookingSlice.reducer;
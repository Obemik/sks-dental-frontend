import { createSlice } from '@reduxjs/toolkit';

const initialState = { isOpen: false, serviceId: null, doctorId: null };

const bookingSlice = createSlice({
  name: 'booking',
  initialState,
  reducers: {
    // openBooking() з хедера, openBooking({ doctorId: 5 }) з картки лікаря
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
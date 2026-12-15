import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { getServices } from '../api/services';

export const fetchServices = createAsyncThunk(
  'services/fetch',
  () => getServices({ limit: 50 }),
  {
    condition: (_, { getState }) => {
      const { status } = getState().services;
      return status === 'idle' || status === 'error';
    },
  }
);

const servicesSlice = createSlice({
  name: 'services',
  initialState: {
    items: [],
    status: 'idle',
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchServices.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchServices.fulfilled, (state, action) => {
        state.status = 'success';
        state.items = action.payload.items;
      })
      .addCase(fetchServices.rejected, (state) => {
        state.status = 'error';
      });
  },
});

export default servicesSlice.reducer;
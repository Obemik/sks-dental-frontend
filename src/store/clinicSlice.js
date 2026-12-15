import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { getClinic } from '../api/clinic';

export const fetchClinic = createAsyncThunk('clinic/fetch', () => getClinic(), {
  condition: (_, { getState }) => {
    const { status } = getState().clinic;
    return status === 'idle' || status === 'error';
  },
});

const clinicSlice = createSlice({
  name: 'clinic',
  initialState: { data: null, status: 'idle' },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchClinic.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchClinic.fulfilled, (state, action) => {
        state.status = 'success';
        state.data = action.payload;
      })
      .addCase(fetchClinic.rejected, (state) => {
        state.status = 'error';
      });
  },
});

export default clinicSlice.reducer;

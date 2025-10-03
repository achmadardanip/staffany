import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { Shift, Week } from '@shared/schema';
import { apiRequest } from '@/lib/queryClient';

interface ShiftsState {
  shifts: Shift[];
  currentWeek: {
    startDate: string;
    endDate: string;
    isPublished: boolean;
    publishedAt?: string;
  };
  loading: boolean;
  error: string | null;
}

const initialState: ShiftsState = {
  shifts: [],
  currentWeek: {
    startDate: '',
    endDate: '',
    isPublished: false,
  },
  loading: false,
  error: null,
};

export const fetchShifts = createAsyncThunk(
  'shifts/fetchShifts',
  async ({ startDate, endDate }: { startDate: string; endDate: string }) => {
    const response = await fetch(`/api/shifts?startDate=${startDate}&endDate=${endDate}`);
    if (!response.ok) {
      throw new Error('Failed to fetch shifts');
    }
    return await response.json();
  }
);

export const fetchWeekStatus = createAsyncThunk(
  'shifts/fetchWeekStatus',
  async (date: string) => {
    const response = await fetch(`/api/weeks/${date}/published`);
    if (!response.ok) {
      throw new Error('Failed to fetch week status');
    }
    return await response.json();
  }
);

export const publishWeek = createAsyncThunk(
  'shifts/publishWeek',
  async (startDate: string) => {
    const response = await apiRequest('POST', `/api/weeks/${startDate}/publish`);
    return await response.json();
  }
);

const shiftsSlice = createSlice({
  name: 'shifts',
  initialState,
  reducers: {
    setCurrentWeek: (state, action: PayloadAction<{ startDate: string; endDate: string }>) => {
      state.currentWeek.startDate = action.payload.startDate;
      state.currentWeek.endDate = action.payload.endDate;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchShifts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchShifts.fulfilled, (state, action) => {
        state.loading = false;
        state.shifts = action.payload;
      })
      .addCase(fetchShifts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to fetch shifts';
      })
      .addCase(fetchWeekStatus.fulfilled, (state, action) => {
        state.currentWeek.isPublished = action.payload.isPublished;
      })
      .addCase(publishWeek.fulfilled, (state, action) => {
        state.currentWeek.isPublished = true;
        state.currentWeek.publishedAt = action.payload.publishedAt;
      });
  },
});

export const { setCurrentWeek, clearError } = shiftsSlice.actions;
export default shiftsSlice.reducer;

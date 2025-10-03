import { configureStore } from '@reduxjs/toolkit';
import shiftsSlice from './shiftsSlice';

export const store = configureStore({
  reducer: {
    shifts: shiftsSlice,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

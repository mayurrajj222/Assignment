import { configureStore } from '@reduxjs/toolkit';
import authSlice from './slices/authSlice';
import dateSlice from './slices/dateSlice';

export const store = configureStore({
  reducer: {
    auth: authSlice,
    date: dateSlice,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
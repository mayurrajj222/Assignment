import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import moment from 'moment';

interface DateState {
  selectedDate: string;
  selectedTime: string;
  currentMonth: string;
}

const initialState: DateState = {
  selectedDate: moment().format('YYYY-MM-DD'),
  selectedTime: moment().format('HH:mm'),
  currentMonth: moment().format('YYYY-MM'),
};

const dateSlice = createSlice({
  name: 'date',
  initialState,
  reducers: {
    setSelectedDate: (state, action: PayloadAction<string>) => {
      state.selectedDate = action.payload;
    },
    setSelectedTime: (state, action: PayloadAction<string>) => {
      state.selectedTime = action.payload;
    },
    setCurrentMonth: (state, action: PayloadAction<string>) => {
      state.currentMonth = action.payload;
    },
  },
});

export const { setSelectedDate, setSelectedTime, setCurrentMonth } = dateSlice.actions;
export default dateSlice.reducer;
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface FilterState {
  query?: string;
  start_date?: string;
  end_date?: string;
}

const initialState: FilterState = {
  query: '',
  start_date: '',
  end_date: ''
};

const filterSlice = createSlice({
  name: 'filter',
  initialState,
  reducers: {
    updateFilter: (state, { payload }: PayloadAction<FilterState>) => {
      state.query = payload.query;
      state.start_date = payload.start_date;
      state.end_date = payload.end_date;
    }
  }
});

export const { updateFilter } = filterSlice.actions;
export default filterSlice.reducer;

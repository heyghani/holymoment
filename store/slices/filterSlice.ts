import { countPhotoService, photoLocationService } from '@/libs/services';
import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface Outlet {
  id: number;
  name: string;
}
interface FilterOutletState {
  isLoading?: boolean;
  outlets?: Outlet[];
  photos?: number | null;
}
interface FilterState {
  query?: string;
  start_date?: string;
  end_date?: string;
  filterOutlet?: FilterOutletState;
}

const initialState: FilterState = {
  query: '',
  start_date: '',
  end_date: '',
  filterOutlet: <FilterOutletState>{}
};

export const fetchOutletLocation = createAsyncThunk('filter/fetchOutletLocation', async () => {
  const response = await photoLocationService();
  return response.data;
});

export const fetchOutletPhotos = createAsyncThunk('filter/outletPhotos', async (outletIds: string) => {
  const response = await countPhotoService(outletIds);
  return response.data;
});

const filterSlice = createSlice({
  name: 'filter',
  initialState,
  reducers: {
    updateFilter: (state, { payload }: PayloadAction<FilterState>) => {
      state.query = payload.query;
      state.start_date = payload.start_date;
      state.end_date = payload.end_date;
    }
  },
  extraReducers: builder => {
    builder
      .addCase(fetchOutletLocation.pending, state => {
        state.filterOutlet!.isLoading = true;
      })
      .addCase(fetchOutletLocation.fulfilled, (state, { payload }: PayloadAction<any>) => {
        state.filterOutlet!.outlets = payload.location;
        state.filterOutlet!.isLoading = false;
      })
      .addCase(fetchOutletLocation.rejected, (state, action) => {
        state.filterOutlet!.isLoading = false;
      })

      .addCase(fetchOutletPhotos.pending, state => {
        state.filterOutlet!.isLoading = true;
      })
      .addCase(fetchOutletPhotos.fulfilled, (state, { payload }: PayloadAction<any>) => {
        state.filterOutlet!.photos = payload;
        state.filterOutlet!.isLoading = false;
      })
      .addCase(fetchOutletPhotos.rejected, (state, action) => {
        state.filterOutlet!.isLoading = false;
      });
  }
});

export const { updateFilter } = filterSlice.actions;
export default filterSlice.reducer;

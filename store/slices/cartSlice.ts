import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { IResponseCart } from '@/libs/interfaces/common';

import { cartService } from '@/libs/services';

interface CartState {
  totalCart: number;
  currentCart: IResponseCart;
  isLoading: boolean;
  isError: boolean;
  errMessage: string;
}

const initialState: CartState = {
  totalCart: 0,
  currentCart: <IResponseCart>{},
  isLoading: false,
  isError: false,
  errMessage: ''
};

export const fetchCurrentCart = createAsyncThunk('cart/fetchCurrentCart', async () => {
  const response = await cartService.getCurrentCart({ promo_code: '' });
  return response.data;
});

export const addPhotoCart = createAsyncThunk('cart/addPhotoCart', async (photoId: number, { rejectWithValue }) => {
  try {
    const response = await cartService.addPhoto({ photo_ids: [photoId] });
    return response;
  } catch (error: any) {
    return rejectWithValue(error.response.data);
  }
});

export const removePhotoCart = createAsyncThunk(
  'cart/removePhotoCart',
  async (photoId: number, { rejectWithValue }) => {
    try {
      const response = await cartService.removePhoto({ photoId });
      return response;
    } catch (error: any) {
      return rejectWithValue(error.response.data);
    }
  }
);

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addCart: (
      state,
      { payload }: PayloadAction<{ is_at_cart: boolean; photoId: number; is_paid_premium: boolean }>
    ) => {
      state.totalCart = payload.is_at_cart ? state.totalCart - 1 : state.totalCart + 1;
    }
  },
  extraReducers: builder => {
    builder
      .addCase(fetchCurrentCart.pending, state => {
        state.isLoading = true;
        state.isError = false;
      })
      .addCase(fetchCurrentCart.fulfilled, (state, { payload }: PayloadAction<any>) => {
        state.currentCart = payload;
        state.isLoading = false;
      })
      .addCase(fetchCurrentCart.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.errMessage = action.error.message || '';
      })

      .addCase(addPhotoCart.pending, state => {
        state.isLoading = true;
        state.isError = false;
      })
      .addCase(addPhotoCart.fulfilled, (state, { payload }: PayloadAction<any>) => {
        state.isLoading = false;
      })
      .addCase(addPhotoCart.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.errMessage = action.error.message || 'Oops! Something went wrong';
      })

      .addCase(removePhotoCart.pending, state => {
        state.isLoading = true;
        state.isError = false;
      })
      .addCase(removePhotoCart.fulfilled, (state, { payload }: PayloadAction<any>) => {
        state.isLoading = false;
      })
      .addCase(removePhotoCart.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.errMessage = action.error.message || 'Oops! Something went wrong';
      });
  }
});

export const { addCart } = cartSlice.actions;
export default cartSlice.reducer;

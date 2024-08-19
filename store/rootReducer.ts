import { combineReducers } from '@reduxjs/toolkit';
import cartReducer from './slices/cartSlice';
import notificationReducer from './slices/notificationSlice';
import filterReducer from './slices/filterSlice';
import paginationReducer from './slices/paginationSlice';
import loginOtpReducer from './slices/loginOtpSlice';

const rootReducer = combineReducers({
  cart: cartReducer,
  notification: notificationReducer,
  filter: filterReducer,
  pagination: paginationReducer,
  loginOtp: loginOtpReducer
});

export type RootState = ReturnType<typeof rootReducer>;
export default rootReducer;

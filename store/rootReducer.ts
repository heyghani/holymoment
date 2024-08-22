import { combineReducers } from '@reduxjs/toolkit';
import cartReducer from './slices/cartSlice';
import notificationReducer from './slices/notificationSlice';

const rootReducer = combineReducers({
  cart: cartReducer,
  notification: notificationReducer
});

export type RootState = ReturnType<typeof rootReducer>;
export default rootReducer;

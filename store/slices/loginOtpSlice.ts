import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface LoginOTPState {
  phone_number: string;
}

const initialState: LoginOTPState = {
  phone_number: ''
};

const loginOtpSlice = createSlice({
  name: 'pagination',
  initialState,
  reducers: {
    updateLoginOTP: (state, { payload }: PayloadAction<LoginOTPState>) => {
      state.phone_number = payload.phone_number;
    }
  }
});

export const { updateLoginOTP } = loginOtpSlice.actions;
export default loginOtpSlice.reducer;

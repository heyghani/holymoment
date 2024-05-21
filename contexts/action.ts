// import modules
import React from 'react';

//import interfaces
import { Action, LoginOTP, Notification } from './store.types';

export const actions = {
  CLEAR_STATE: 'CLEAR_STATE',
  LOGIN_OTP: 'LOGIN_OTP',
  UPDATE_NOTIFICATION: 'UPDATE_NOTIFICATION'
};

export const useActions = (dispatch: React.Dispatch<Action>) => ({
  CLEAR_STATE: () => dispatch({ type: actions.CLEAR_STATE, payload: {} }),
  LOGIN_OTP: (value: LoginOTP) => dispatch({ type: actions.LOGIN_OTP, payload: value }),
  UPDATE_NOTIFICATION: (value: Notification) => dispatch({ type: actions.UPDATE_NOTIFICATION, payload: value })
});

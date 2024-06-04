// import modules
import React from 'react';

//import interfaces
import { Action, Filter, LoginOTP, Notification, Pagination } from './store.types';

export const actions = {
  CLEAR_STATE: 'CLEAR_STATE',
  LOGIN_OTP: 'LOGIN_OTP',
  UPDATE_NOTIFICATION: 'UPDATE_NOTIFICATION',
  UPDATE_FILTER: 'UPDATE_FILTER',
  UPDATE_PAGINATION: 'UPDATE_PAGINATION'
};

export const useActions = (dispatch: React.Dispatch<Action>) => ({
  CLEAR_STATE: () => dispatch({ type: actions.CLEAR_STATE, payload: {} }),
  LOGIN_OTP: (value: LoginOTP) => dispatch({ type: actions.LOGIN_OTP, payload: value }),
  UPDATE_NOTIFICATION: (value: Notification) => dispatch({ type: actions.UPDATE_NOTIFICATION, payload: value }),
  UPDATE_FILTER: (value: Filter) => dispatch({ type: actions.UPDATE_FILTER, payload: value }),
  UPDATE_PAGINATION: (value: Pagination) => dispatch({ type: actions.UPDATE_PAGINATION, payload: value })
});

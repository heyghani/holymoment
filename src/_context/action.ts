import React from 'react';
import { Action, Notification } from './store.types';

export const actions = {
  CLEAR_STATE: 'CLEAR_STATE',
  UPDATE_NOTIFICATION: 'UPDATE_NOTIFICATION'
};

export const useActions = (dispatch: React.Dispatch<Action>) => ({
  CLEAR_STATE: () => dispatch({ type: actions.CLEAR_STATE, payload: {} }),
  UPDATE_NOTIFICATION: (value: Notification) => dispatch({ type: actions.UPDATE_NOTIFICATION, payload: value })
});

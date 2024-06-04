/* eslint-disable react-hooks/rules-of-hooks */
'use client';

// import modules
import React from 'react';
import { useActions } from './action';
import { reducer } from './reducer';

// import interfaces
import { InitialState } from './store.types';

export const INITIAL_STATE: InitialState = {
  loginOTP: {
    phone_number: ''
  },
  notification: {
    show: false,
    type: 'error',
    position: {
      horizontal: 'center',
      vertical: 'top'
    },
    message: ''
  },
  filter: {
    query: '',
    start_date: '',
    end_date: ''
  },
  pagination: {
    currentPage: 0,
    limit: 15
  }
};

export const StoreContext = React.createContext({
  state: INITIAL_STATE,
  actions: useActions(value => value)
});

export const StoreContextProvider = ({ children }: React.PropsWithChildren<unknown>) => {
  const [state, dispatch] = React.useReducer(reducer, INITIAL_STATE);

  const actions = useActions(dispatch);

  return <StoreContext.Provider value={{ state, actions }}>{children}</StoreContext.Provider>;
};

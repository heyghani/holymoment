'use client';

/* eslint-disable react-hooks/rules-of-hooks */
import React from 'react';
import { InitialState } from './store.types';
import { useActions } from './action';
import { reducer } from './reducer';

export const INITIAL_STATE: InitialState = {
  notification: {
    show: false,
    message: ''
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
  // react-hooks/rules-of-hooks
};

import { INITIAL_STATE } from './context';
import { actions } from './action';
import { Action, InitialState } from './store.types';

const actionTypes = (state: InitialState, { type, payload }: Action) => {
  switch (type) {
    case actions.CLEAR_STATE:
      return INITIAL_STATE;

    case actions.UPDATE_NOTIFICATION:
      return {
        ...state,
        notification: {
          show: payload.show,
          message: payload.message
        }
      };
    default:
      return state;
  }
};

export const reducer = (state: InitialState, { type, payload }: Action) => {
  const result = actionTypes(state, { type, payload });

  return result;
};

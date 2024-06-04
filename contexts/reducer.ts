// import modules
import { INITIAL_STATE } from './context';
import { actions } from './action';

// import interfaces
import { Action, InitialState } from './store.types';

const actionTypes = (state: InitialState, { type, payload }: Action) => {
  switch (type) {
    case actions.CLEAR_STATE:
      return INITIAL_STATE;

    case actions.LOGIN_OTP:
      return {
        ...state,
        loginOTP: {
          phone_number: payload.phone_number
        }
      };

    case actions.UPDATE_NOTIFICATION:
      return {
        ...state,
        notification: {
          show: payload.show,
          type: payload.type,
          position: {
            horizontal: payload.position.horizontal,
            vertical: payload.position.vertical
          },
          message: payload.message
        }
      };

    case actions.UPDATE_FILTER:
      return {
        ...state,
        filter: {
          ...state.filter,
          query: payload.query,
          start_date: payload.start_date,
          end_date: payload.end_date
        }
      };

    case actions.UPDATE_PAGINATION:
      return {
        ...state,
        pagination: {
          currentPage: payload.currentPage,
          limit: payload.limit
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

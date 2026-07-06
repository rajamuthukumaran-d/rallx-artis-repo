import { actions } from '../action';
import { Action } from '../combinedReducer';

const initBalanaceState = {
  total: 0,
};

export const balance = {
  dispatch: (state: any = initBalanaceState, action: Action) => {
    switch (action.type) {
      case actions.UPDATE_BALANCE: {
        return {
          ...state,
          total: action?.payload,
        };
      }

      default:
        return state;
    }
  },

  state: initBalanaceState,
};

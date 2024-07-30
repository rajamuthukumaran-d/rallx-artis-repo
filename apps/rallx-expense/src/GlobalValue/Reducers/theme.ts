import { actions } from '../action';
import { Action } from '../combinedReducer';

const initThemeState = {
  accent: '',
};

export const theme = {
  dispatch: (state: any = initThemeState, action: Action) => {
    switch (action.type) {
      case actions.UPDATE_THEME: {
        return {
          ...state,
          accent: action?.payload,
        };
      }

      default:
        return state;
    }
  },

  state: initThemeState,
};

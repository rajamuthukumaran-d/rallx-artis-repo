import { actions, initState } from '.';
import { reducers } from './Reducers';

export type Action = {
  type: string;
  payload: any;
};

export const combineReducers =
  (reducer: { [x: string]: (arg0: any, arg1: any) => any }) =>
  (state: typeof initState, action: Action) => {
    // Restore GlobalValues from persistant storage
    if (action.type === actions.RESTORE_GLOBAL_STORE) {
      return action.payload;
    }

    return Object.keys(reducer).reduce((acc: any, reducerKey) => {
      return {
        ...acc,
        [reducerKey]: reducer[reducerKey](acc[reducerKey], action),
      };
    }, state);
  };

export const rootReducer = combineReducers(
  Object.keys(reducers).reduce(
    (acc, key) => ({
      ...acc,
      [key]: (reducers as any)[key].dispatch,
    }),
    {}
  )
);

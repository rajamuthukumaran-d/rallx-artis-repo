import React, { useContext, useEffect, useMemo, useReducer } from 'react';
import { rootReducer } from './combinedReducer';
import { reducers } from './Reducers';
import { GlobalValueProps } from './type';
import { ReactChild } from '@rallx-artis/react-common-types';
import { getAsyncData, setAsyncData } from '@rallx-artis/use-async-storage';
import { actions } from './action';
import { useDidUpdateEffect } from '@rallx-artis/react-hooks';

export const initState: GlobalValueProps = Object.keys(reducers).reduce(
  (acc, key) => ({
    ...acc,
    [key]: (reducers as any)[key].state,
  }),
  {}
) as GlobalValueProps;

const GlobalProviderContext = React.createContext({
  state: initState,
  // eslint-disable-next-line @typescript-eslint/no-empty-function
  dispatch: (action: any) => {},
});

const GlobalValue: React.FC<ReactChild> = ({ children }) => {
  const [state, dispatch] = useReducer(rootReducer, initState);
  const store = useMemo(() => ({ state, dispatch }), [state]);

  // Persist GlobalValueState --------------------------------
  useDidUpdateEffect(() => {
    const newData = JSON.stringify(store.state);

    getAsyncData('globalValue', true).then((res) => {
      if (newData !== res) {
        setAsyncData('globalValue', newData);
      }
    });
  }, [store.state]);

  useEffect(() => {
    getAsyncData('globalValue').then((res) => {
      if (res) {
        dispatch({
          type: actions.RESTORE_GLOBAL_STORE,
          payload: res,
        });
      }
    });
  }, []);
  // --------------------------------------------------------------

  return (
    <GlobalProviderContext.Provider value={store as any}>
      {children}
    </GlobalProviderContext.Provider>
  );
};

export const useGlobalValue = () => {
  return useContext(GlobalProviderContext);
};

export default GlobalValue;

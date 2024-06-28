import React, { useContext, useMemo, useReducer } from 'react';
import { rootReducer } from './combinedReducer';
import { reducers } from './Reducers';
import { GlobalValueProps } from './type';
import { ReactChild } from '@rallx-artis/react-common-types';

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

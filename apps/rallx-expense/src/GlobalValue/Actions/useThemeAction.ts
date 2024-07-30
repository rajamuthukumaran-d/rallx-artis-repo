import { actions } from '../action';
import { useGlobalValue } from '../store';

export const useThemeAction = () => {
  const { state, dispatch } = useGlobalValue();

  const updateTheme = (accent: string) => {
    dispatch({
      type: actions.UPDATE_THEME,
      payload: accent,
    });
  };

  return {
    updateTheme,
    accent: state?.theme.accent,
  };
};

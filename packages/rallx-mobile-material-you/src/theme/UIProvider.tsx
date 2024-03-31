import React from 'react';
import {
  PaperProvider,
  configureFonts,
  MD3DarkTheme,
  MD3LightTheme,
} from 'react-native-paper';
import { useColorScheme } from 'react-native';
import { useTheme } from 'react-hooks';
import { ReactChild } from 'react-common-types';

const UIProvider: React.FC<ReactChild> = ({ children }) => {
  const { themeConfig } = useTheme();
  const { theme, themeMode, fontFamily } = themeConfig || {};

  const deviceColorScheme = useColorScheme();
  const isDark = themeMode === 'dark' || deviceColorScheme === 'dark';
  const defaultTheme = isDark
    ? theme?.dark ?? MD3DarkTheme
    : theme?.light ?? MD3LightTheme;

  return (
    <PaperProvider
      theme={{
        ...defaultTheme,
        dark: isDark,
        colors: defaultTheme.colors,
        fonts: fontFamily
          ? configureFonts({
              config: {
                fontFamily: fontFamily,
              },
            })
          : defaultTheme.fonts,
      }}
    >
      {children}
    </PaperProvider>
  );
};

export default UIProvider;

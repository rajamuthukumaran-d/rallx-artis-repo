import { enGB, registerTranslation } from 'react-native-paper-dates';
import { Text, ThemeProvider } from '@rallx-artis/rallx-mobile-material-you';
import '../../global.css';
import { Stack } from 'expo-router';
import { defaultAccent, usePrimaryFont } from '../config';
import { Platform, useColorScheme, View } from 'react-native';
import { ThemeProvider as NavigationThemeProvider } from '@react-navigation/native';
import DataProvider from '../data';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { BottomSheetModalProvider } from '@gorhom/bottom-sheet';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { useMaterial3Theme } from '@pchmn/expo-material3-theme';
import { useThemeBackground } from '../components/ScreenLayouts';
import GlobalValue from '../GlobalValue/store';
import { useThemeAction } from '../GlobalValue/Actions';
import { useEffect, useMemo } from 'react';

registerTranslation('en-GB', enGB);

const Layout: React.FC = () => {
  const [isPrimaryFontLoaded] = usePrimaryFont();

  if (!isPrimaryFontLoaded) {
    return (
      <View>
        <Text>Loading...</Text>
      </View>
    );
  }

  return (
    <GlobalValue>
      <Component />
    </GlobalValue>
  );
};

// Work around to use GlobalValue context
const Component: React.FC = () => {
  const colorScheme = useColorScheme();
  const background = useThemeBackground();
  const { accent } = useThemeAction();
  const { theme, updateTheme, resetTheme } = useMaterial3Theme({
    fallbackSourceColor: defaultAccent,
    sourceColor: accent || undefined,
  });

  const isDark = colorScheme === 'dark';

  useEffect(() => {
    if (accent) {
      updateTheme(accent);
    } else {
      resetTheme();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [accent]);

  const navigationTheme = useMemo(() => {
    return {
      dark: isDark,
      colors: {
        primary: theme[isDark ? 'dark' : 'light'].primary,
        background: theme[isDark ? 'dark' : 'light'].background,
        card: theme[isDark ? 'dark' : 'light'].elevation.level3,
        text: theme[isDark ? 'dark' : 'light'].primary,
        border: theme[isDark ? 'dark' : 'light'].outline,
        notification: theme[isDark ? 'dark' : 'light'].tertiary,
      },
    };
  }, [isDark, theme]);

  return (
    <SafeAreaProvider>
      <GestureHandlerRootView style={{ flex: 1 }}>
        <BottomSheetModalProvider>
          <DataProvider>
            <NavigationThemeProvider value={navigationTheme}>
              <ThemeProvider
                theme={{
                  dark: { colors: theme.dark },
                  light: { colors: theme.light },
                }}
                fontFamily="Montserrat"
              >
                <Stack
                  screenOptions={{
                    navigationBarColor: isDark
                      ? theme.dark.surfaceContainerHigh
                      : theme.light.surfaceContainerHigh,
                    statusBarColor: background,
                    statusBarStyle:
                      Platform.OS === 'android'
                        ? isDark
                          ? 'light'
                          : 'dark'
                        : undefined,
                  }}
                >
                  <Stack.Screen
                    name="(tabs)"
                    options={{ headerShown: false }}
                  />
                  <Stack.Screen
                    name="(models)"
                    options={{ headerShown: false }}
                  />
                </Stack>
              </ThemeProvider>
            </NavigationThemeProvider>
          </DataProvider>
        </BottomSheetModalProvider>
      </GestureHandlerRootView>
    </SafeAreaProvider>
  );
};

export const unstable_settings = {
  initialRouteName: '(tabs)',
};

export default Layout;

import 'reflect-metadata';
import { enGB, registerTranslation } from 'react-native-paper-dates';
import { Text, ThemeProvider } from '@rallx-artis/rallx-mobile-material-you';
import '../../global.css';
import { Stack } from 'expo-router';
import {
  DarkTheme,
  LightTheme,
  reactNativePaperDark,
  reactNativePaperLight,
} from '@rallx-artis/rallx-purple-theme';
import { usePoppins } from '@rallx-artis/react-native-hook';
import { useColorScheme, View } from 'react-native';
import { ThemeProvider as NavigationThemeProvider } from '@react-navigation/native';

registerTranslation('en-GB', enGB);

const Layout: React.FC = () => {
  const [isFontLoaded] = usePoppins();
  const colorScheme = useColorScheme();

  if (!isFontLoaded) {
    return (
      <View>
        <Text>Loading...</Text>
      </View>
    );
  }

  return (
    <NavigationThemeProvider
      value={colorScheme === 'dark' ? DarkTheme : LightTheme}
    >
      <ThemeProvider
        theme={{
          dark: reactNativePaperDark,
          light: reactNativePaperLight,
        }}
        fontFamily="poppins"
      >
        <Stack>
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          <Stack.Screen name="(models)" options={{ headerShown: false }} />
        </Stack>
      </ThemeProvider>
    </NavigationThemeProvider>
  );
};

export const unstable_settings = {
  initialRouteName: '(tabs)',
};

export default Layout;

import { Stack } from 'expo-router';
import { HeaderBackButton } from '../../components/BackButton';
import { useTheme } from '@rallx-artis/rallx-mobile-material-you';
import { useThemeBackground } from '../../components/ScreenLayouts';
import { Platform } from 'react-native';

const Layout = () => {
  const { colorScheme, isDark } = useTheme();
  const background = useThemeBackground();

  const themeBg = isDark ? colorScheme.background : colorScheme.surfaceVariant;

  return (
    <Stack
      screenOptions={{
        presentation: 'modal',
        headerLeft: HeaderBackButton,
        headerLargeStyle: {
          backgroundColor: themeBg,
        },
        headerStyle: {
          backgroundColor: themeBg,
        },
        navigationBarColor: background,
        statusBarColor: themeBg,
        statusBarStyle:
          Platform.OS === 'android' ? (isDark ? 'light' : 'dark') : undefined,
      }}
    >
      <Stack.Screen name="AddExpense" options={{ title: 'Add Expense' }} />
      <Stack.Screen name="AddCategory" options={{ title: 'Add Category' }} />
      <Stack.Screen name="AddAccount" options={{ title: 'Add Account' }} />
      <Stack.Screen name="Theme" options={{ title: 'Theme' }} />
    </Stack>
  );
};

export default Layout;

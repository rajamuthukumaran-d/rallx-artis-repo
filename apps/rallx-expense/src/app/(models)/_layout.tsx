import { Stack } from 'expo-router';

const Layout = () => {
  return (
    <Stack
      screenOptions={{
        presentation: 'modal',
      }}
    >
      <Stack.Screen name="AddExpense" options={{ title: 'Add Expense' }} />
      <Stack.Screen name="AddCategory" options={{ title: 'Add Category' }} />
    </Stack>
  );
};

export default Layout;

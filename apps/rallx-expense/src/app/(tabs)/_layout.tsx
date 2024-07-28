import {
  Entypo,
  FontAwesome5,
  MaterialCommunityIcons,
  MaterialIcons,
} from '@expo/vector-icons';
import { withLayoutContext } from 'expo-router';

import { createMaterialBottomTabNavigator } from 'react-native-paper/react-navigation';
import Header from '../../components/Header';
import { useTheme } from '@rallx-artis/rallx-mobile-material-you';

const { Navigator } = createMaterialBottomTabNavigator();

const Tabs = withLayoutContext(Navigator);

const Layout: React.FC = () => {
  const { colorScheme } = useTheme();

  return (
    <>
      <Header />
      <Tabs activeColor={colorScheme.primary}>
        <Tabs.Screen
          name="index"
          options={{
            title: 'Expense',
            headerShown: false,
            tabBarIcon: ({ color }: never) => (
              <Entypo name="wallet" size={24} color={color} />
            ),
          }}
        />
        <Tabs.Screen
          name="Stats"
          options={{
            title: 'Statistics',
            headerShown: false,
            tabBarIcon: ({ color }: never) => (
              <Entypo name="area-graph" size={24} color={color} />
            ),
          }}
        />
        <Tabs.Screen
          name="Fund"
          options={{
            title: 'Funds',
            tabBarIcon: ({ color }: never) => (
              <FontAwesome5 name="money-bill-wave" size={24} color={color} />
            ),
          }}
        />
        <Tabs.Screen
          name="Budget"
          options={{
            title: 'Budget',
            tabBarIcon: ({ color }: never) => (
              <MaterialCommunityIcons
                name="clipboard-list-outline"
                size={24}
                color={color}
              />
            ),
          }}
        />
        <Tabs.Screen
          name="Settings"
          options={{
            title: 'Settings',
            tabBarIcon: ({ color }: never) => (
              <MaterialIcons name="settings" size={24} color={color} />
            ),
          }}
        />
      </Tabs>
    </>
  );
};

export default Layout;

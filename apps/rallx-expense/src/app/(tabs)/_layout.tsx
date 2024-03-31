// import { Tabs } from 'expo-router';
import {
  MaterialIcons,
  MaterialCommunityIcons,
  Entypo,
  FontAwesome5,
  FontAwesome,
} from '@expo/vector-icons';
import { withLayoutContext } from 'expo-router';
import { Theme } from 'rallx-purple-theme';

import { createMaterialBottomTabNavigator } from 'react-native-paper/react-navigation';

const { Navigator } = createMaterialBottomTabNavigator();

const Tabs = withLayoutContext(Navigator);

const Layout: React.FC = () => {
  return (
    <Tabs>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Expense',
          headerShown: false,
          tabBarIcon: ({ color }) => (
            <FontAwesome5 name="money-bill-wave" size={24} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="Accounts"
        options={{
          title: 'Accounts',
          tabBarIcon: ({ color }) => (
            <Entypo name="wallet" size={24} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="Budget"
        options={{
          title: 'Budget',
          tabBarIcon: ({ color }) => (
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
          tabBarIcon: ({ color }) => (
            <MaterialIcons name="settings" size={24} color={color} />
          ),
        }}
      />
    </Tabs>
  );
};

export default Layout;

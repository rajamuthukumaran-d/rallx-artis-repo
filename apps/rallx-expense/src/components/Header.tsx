import { Text, useTheme } from '@rallx-artis/rallx-mobile-material-you';
import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const Header: React.FC = () => {
  const { colorScheme } = useTheme();
  const { top } = useSafeAreaInsets();

  return (
    <View
      className="px-4 mb-6 h-20 flex-row justify-between items-center"
      style={{ backgroundColor: colorScheme.background, top }}
    >
      <Text
        style={{
          color: colorScheme.secondary,
          fontFamily: 'Montserrat_medium',
        }}
        className="text-4xl"
      >
        Rallx
      </Text>
      <View className="items-end">
        <Text>Rajamuthukumaran D</Text>
        <Text style={{ color: colorScheme.primary }}>₹ 10,00,00,000</Text>
      </View>
    </View>
  );
};

export default Header;

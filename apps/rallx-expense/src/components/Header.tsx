import { Text, useTheme } from '@rallx-artis/rallx-mobile-material-you';
import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useBalanceAction } from '../GlobalValue/Actions/useBalanceAction';
import { useEffect } from 'react';
import { currency } from '@rallx-artis/common-functions';
import { fontPrimary } from '../config';
import { useThemeBackground } from './ScreenLayouts';

const Header: React.FC = () => {
  const { balance, reload } = useBalanceAction();
  const { colorScheme } = useTheme();
  const background = useThemeBackground();
  const { top } = useSafeAreaInsets();

  useEffect(() => {
    reload();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <View
      style={{
        paddingTop: top,
        backgroundColor: background,
      }}
    >
      <View className="p-4 flex-row justify-between items-center">
        <Text
          style={{
            color: colorScheme.primary,
            fontFamily: fontPrimary.medium,
          }}
          className="text-4xl"
        >
          Rallx
        </Text>
        <View className="items-end">
          <Text>Rajamuthukumaran D</Text>
          <Text style={{ color: colorScheme.primary }}>
            {currency(balance)}
          </Text>
        </View>
      </View>
    </View>
  );
};

export default Header;

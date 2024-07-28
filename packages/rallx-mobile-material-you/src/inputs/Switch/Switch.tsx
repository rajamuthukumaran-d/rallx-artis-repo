import { CommonInputComponentBase } from '@rallx-artis/react-common-types';
import { Platform, View } from 'react-native';
import { ReactNativeComponentBase } from '@rallx-artis/react-native-common-types';
import { Switch as RNSwitch } from 'react-native-paper';
import { Text } from '../../outputs';
import clsx from 'clsx';

export type SwitchProps = ReactNativeComponentBase<{
  checked?: boolean;
  label?: string;
  onChange?: (value: boolean) => void;
}> &
  CommonInputComponentBase;

export const Switch: React.FC<SwitchProps> = ({
  checked,
  label,
  onChange,
  ...rest
}) => {
  return (
    <View>
      <View className="flex-row items-center">
        <RNSwitch
          value={checked}
          onValueChange={() => onChange && onChange(!checked)}
          {...rest}
        />
        {label && (
          <Text className={clsx(Platform.OS === 'ios' && 'ml-2')}>{label}</Text>
        )}
      </View>
    </View>
  );
};

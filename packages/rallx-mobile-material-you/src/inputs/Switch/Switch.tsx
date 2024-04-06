import { CommonInputComponentBase } from 'react-common-types';
import { ReactNativeComponentBase } from 'react-native-common-types';
import { Switch as RNSwitch } from 'react-native-paper';

export type SwitchProps = ReactNativeComponentBase<{
  checked?: boolean;
  label?: string;
  onChange?: (value: boolean) => void;
}> &
  CommonInputComponentBase;

const Switch: React.FC<SwitchProps> = ({
  checked,
  label,
  onChange,
  ...rest
}) => {
  return (
    <RNSwitch
      value={checked}
      onValueChange={() => onChange && onChange(!checked)}
      {...rest}
    />
  );
};

export default Switch;

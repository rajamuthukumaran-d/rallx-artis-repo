import { View } from 'react-native';
import { Checkbox as RNCheckbox } from 'react-native-paper';
import { CheckBoxProps } from './types';
import { ErrorText, Text } from '../../outputs';
import { useTheme } from '../../theme';

const Checkbox: React.FC<CheckBoxProps> = ({
  label,
  checked,
  loading,
  disabled,
  color,
  error,
  ...rest
}) => {
  const { colorScheme } = useTheme();

  return (
    <View>
      {label && <Text>{label}</Text>}
      <RNCheckbox
        status={checked ? 'checked' : 'unchecked'}
        disabled={loading || disabled}
        color={error ? colorScheme.error : color}
        {...rest}
      />
      <ErrorText error={error} />
    </View>
  );
};

export default Checkbox;

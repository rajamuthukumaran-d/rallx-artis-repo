import { View } from 'react-native';
import { Checkbox as RNCheckbox, TouchableRipple } from 'react-native-paper';
import { CheckBoxProps } from './types';
import { ErrorText, Text } from '../../outputs';
import { useTheme } from '../../theme';
import { useCallback } from 'react';

export const Checkbox: React.FC<CheckBoxProps> = ({
  label,
  checked,
  loading,
  disabled,
  color,
  error,
  onChange,
  children,
  ...rest
}) => {
  const { colorScheme } = useTheme();
  const labelText = label || children;

  const handlePress = useCallback(() => {
    onChange && onChange(!checked);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [checked]);

  return (
    <View>
      <View className="flex-row items-center">
        <RNCheckbox
          status={checked ? 'checked' : 'unchecked'}
          disabled={loading || disabled}
          color={error ? colorScheme.error : color}
          onPress={handlePress}
          {...rest}
        />
        {labelText && (
          <TouchableRipple onPress={handlePress}>
            <Text>{labelText}</Text>
          </TouchableRipple>
        )}
      </View>
      <ErrorText error={error} />
    </View>
  );
};

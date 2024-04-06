import { View } from 'react-native';
import { RadioButton as RNRadioButton } from 'react-native-paper';
import { RadioButtonsOption, RadioButtonsProps } from './types';
import { Text } from '../../outputs';

export const RadioButtons: React.FC<RadioButtonsProps> = ({
  onChange,
  disabled,
  loading,
  options,
  ...rest
}) => {
  return (
    <RNRadioButton.Group onValueChange={onChange} {...rest}>
      {options?.map((option) => (
        <RadioButton
          key={option.label}
          disabled={disabled || loading}
          {...option}
        />
      ))}
    </RNRadioButton.Group>
  );
};

export const RadioButton: React.FC<
  RadioButtonsOption & { disabled?: boolean }
> = ({ label, ...rest }) => {
  return (
    <View>
      <Text>{label}</Text>
      <RNRadioButton {...rest} />
    </View>
  );
};

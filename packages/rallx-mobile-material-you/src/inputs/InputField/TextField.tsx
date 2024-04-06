import { TextInput } from 'react-native-paper';
import { InputFieldProps } from './types';
import { View } from 'react-native';
import { ErrorText } from '../../outputs';

export const TextField: React.FC<InputFieldProps> = ({
  error,
  loading,
  disabled,
  ...rest
}) => {
  return (
    <View>
      <TextInput disabled={disabled || loading} error={!!error} {...rest} />
      <ErrorText error={error} />
    </View>
  );
};

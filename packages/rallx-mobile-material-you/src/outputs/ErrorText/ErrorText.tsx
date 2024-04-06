import { ReactNativeComponentBase } from 'react-native-common-types';
import { HelperText } from 'react-native-paper';

export type ErrorTextProps = ReactNativeComponentBase<{
  error?: string;
}>;

export const ErrorText: React.FC<ErrorTextProps> = ({ error, ...rest }) => {
  return (
    <HelperText type="error" visible={!!error} {...rest}>
      {error}
    </HelperText>
  );
};

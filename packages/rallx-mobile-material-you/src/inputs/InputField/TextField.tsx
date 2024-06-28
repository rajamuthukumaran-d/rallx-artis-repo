import { TextInput } from 'react-native-paper';
import { InputFieldProps } from './types';
import { View } from 'react-native';
import { ErrorText } from '../../outputs';
import clsx from 'clsx';

export const TextField: React.FC<InputFieldProps> = ({
  error,
  loading,
  disabled,
  leftIcon,
  rightIcon,
  maxLength,
  value,
  showLength,
  unmountErrorWhenNoErrors,
  multiline,
  className,
  ...rest
}) => {
  return (
    <View>
      <TextInput
        className={clsx(multiline && 'min-h-32', className)}
        multiline={multiline}
        value={value}
        disabled={disabled || loading}
        error={!!error}
        right={
          rightIcon ? (
            <TextInput.Icon icon={rightIcon} />
          ) : (
            showLength &&
            maxLength && (
              <TextInput.Affix text={`${value?.length || 0}/${maxLength}`} />
            )
          )
        }
        left={leftIcon && <TextInput.Icon icon={leftIcon} />}
        maxLength={maxLength}
        {...rest}
      />
      <ErrorText
        unmountErrorWhenNoErrors={unmountErrorWhenNoErrors}
        error={error}
      />
    </View>
  );
};

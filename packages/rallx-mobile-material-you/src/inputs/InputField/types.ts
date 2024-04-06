import type { ReactNode } from 'react';
import type { CommonInputComponentBase } from 'react-common-types';
import type { KeyboardType } from 'react-native';
import type { ReactNativeComponentBase } from 'react-native-common-types';

export type InputFieldProps = ReactNativeComponentBase<{
  type?: 'outlined' | 'flat';
  label?: string;
  placeholder?: string;
  value?: string;
  onChangeText?: (text: string) => void;
  onBlur?: (e: any) => void;
  onFocus?: (e: any) => void;
  rightIcon?: ReactNode;
  leftIcon?: ReactNode;
  error?: string;
  keyboardType?: KeyboardType;
}> &
  CommonInputComponentBase;

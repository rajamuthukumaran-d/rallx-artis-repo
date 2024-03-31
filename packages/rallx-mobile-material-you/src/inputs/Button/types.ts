import type { GestureResponderEvent } from 'react-native';
import { ReactNativeComponentBase } from 'react-native-common-types';
import type { ButtonProps as RNButtonProps } from 'react-native-paper';

export type ButtonProps = ReactNativeComponentBase<{
  title?: string;
  onPress?: (e: GestureResponderEvent) => void;
  rightIcon?: any;
  leftIcon?: any;
  disabled?: boolean;
  loading?: boolean;
  variant?: 'transparent' | 'outlined' | 'solid' | 'floating' | 'secondary';
}>;

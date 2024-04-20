import { ReactChild } from '@rallx-artis/react-common-types';
import type { GestureResponderEvent } from 'react-native';
import type { ButtonProps as RNButtonProps } from 'react-native-paper';

export type ButtonProps = {
  title?: string;
  onPress?: (e: GestureResponderEvent) => void;
  rightIcon?: any;
  leftIcon?: any;
  style?: any;
  disabled?: boolean;
  loading?: boolean;
  variant?: 'transparent' | 'outlined' | 'solid' | 'floating' | 'secondary';
} & ReactChild;

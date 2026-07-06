import { CommonInputComponentBase } from '@rallx-artis/react-common-types';
import { ReactNativeComponentBase } from '@rallx-artis/react-native-common-types';

export type CheckBoxProps = {
  checked?: boolean;
  label?: string;
  color?: string;
  error?: string;
  children?: string;
  onChange?: (value: boolean) => void;
} & Omit<ReactNativeComponentBase, 'children'> &
  CommonInputComponentBase;

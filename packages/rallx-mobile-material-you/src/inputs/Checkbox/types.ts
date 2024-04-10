import { CommonInputComponentBase } from 'react-common-types';
import { ReactNativeComponentBase } from 'react-native-common-types';

export type CheckBoxProps = ReactNativeComponentBase<{
  checked?: boolean;
  label?: string;
  color?: string;
  error?: string;
  onChange?: (value: boolean) => void;
}> &
  CommonInputComponentBase;

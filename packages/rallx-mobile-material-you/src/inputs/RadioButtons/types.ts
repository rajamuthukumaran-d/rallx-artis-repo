import { CommonInputComponentBase } from 'react-common-types';
import { ReactNativeComponentBase } from 'react-native-common-types';

export type RadioButtonsProps = ReactNativeComponentBase<{
  options: RadioButtonsOption[];
  value: any;
  onChange: (value: any) => void;
}> &
  CommonInputComponentBase;

export type RadioButtonsOption = {
  label: string;
  value: any;
};

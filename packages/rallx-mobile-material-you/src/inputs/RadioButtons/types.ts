import { optionProps } from 'common-types';
import { CommonInputComponentBase } from 'react-common-types';
import { ReactNativeComponentBase } from 'react-native-common-types';

type ListDirection = 'horizontal' | 'vertical';

export type RadioButtonsProps = ReactNativeComponentBase<{
  options: optionProps[];
  value?: any;
  onChange: (value: any) => void;
  listDirection?: ListDirection;
}> &
  CommonInputComponentBase;

export type RadioButtonProps = ReactNativeComponentBase<
  optionProps & { disabled?: boolean }
>;

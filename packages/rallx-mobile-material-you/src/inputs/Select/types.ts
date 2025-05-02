import { optionProps } from '@rallx-artis/common-types';
import { CommonInputComponentBase } from '@rallx-artis/react-common-types';
import { ReactNativeComponentBase } from '@rallx-artis/react-native-common-types';

export type SelectOption = optionProps & {
  icon?: string;
  //   section?: string;
};

type MultiSelectValue = {
  isMultiSelection?: true;
  value?: string[];
};

export type SelectProps = ReactNativeComponentBase<{
  value?: string;
  onChange?: (value: any) => void;
  options?: SelectOption[];
  label?: string;
  //   hasSections?: boolean;
  hasClear?: boolean;
  isMultiSelection?: boolean;
  error?: string;
  unmountErrorWhenNoErrors?: boolean;
}> &
  MultiSelectValue &
  CommonInputComponentBase;

export type SelectEntry = {
  data: SelectOption;
  onChange: (e: SelectOption) => void;
  isMultiSelection?: boolean;
  value?: string;
} & MultiSelectValue;

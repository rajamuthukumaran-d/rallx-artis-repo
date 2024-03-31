import { Text as RNText } from 'react-native-paper';
import { TextProps } from './types';
import { forwardRef } from 'react';

export const Text: React.FC<TextProps> = forwardRef(
  ({ children, ...rest }, ref) => {
    return (
      <RNText ref={ref} {...rest}>
        {children}
      </RNText>
    );
  }
);

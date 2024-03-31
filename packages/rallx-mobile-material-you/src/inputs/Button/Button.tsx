import React from 'react';
import { Button as RNButton } from 'react-native-paper';
import type { ButtonProps } from './types';

const varientConvertion = {
  transparent: 'text',
  outlined: 'outlined',
  solid: 'contained',
  floating: 'elevated',
  secondary: 'contained-tonal',
} as const;

export const Button = React.forwardRef(
  (
    { children, title, rightIcon, leftIcon, variant, ...rest }: ButtonProps,
    ref
  ) => {
    const icon = rightIcon ?? leftIcon;
    const iconDirection = rightIcon ? '' : '';

    return (
      <RNButton
        ref={ref}
        icon={icon}
        mode={variant ? varientConvertion[variant] : 'contained'}
        {...rest}
      >
        {title || children}
      </RNButton>
    );
  }
);

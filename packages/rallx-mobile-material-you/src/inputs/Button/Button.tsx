import { Button as RNButton } from 'react-native-paper';
import type { ButtonProps } from './types';
import { omit } from 'lodash';

const varientConvertion = {
  transparent: 'text',
  outlined: 'outlined',
  solid: 'contained',
  floating: 'elevated',
  secondary: 'contained-tonal',
} as const;

export const Button = ({
  children,
  title,
  rightIcon,
  leftIcon,
  variant,
  style,
  ...rest
}: ButtonProps) => {
  const icon = rightIcon ?? leftIcon;

  return (
    <RNButton
      icon={icon}
      mode={variant ? varientConvertion[variant] : 'contained'}
      textColor={style?.color}
      style={omit(style, 'color')}
      {...rest}
    >
      {title || children}
    </RNButton>
  );
};

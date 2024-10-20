import { useTheme } from '@rallx-artis/rallx-mobile-material-you';
import { ReactChild } from '@rallx-artis/react-common-types';
import clsx from 'clsx';
import { View } from 'react-native';

type Props = { className?: string; backgroundColor?: string } & ReactChild;

export const Card: React.FC<Props> = ({
  className,
  backgroundColor,
  children,
}) => {
  const { colorScheme, isDark } = useTheme();

  return (
    <View
      className={clsx('p-6 rounded-2xl shadow-md', className)}
      style={{
        backgroundColor: backgroundColor
          ? backgroundColor
          : isDark
          ? colorScheme.primaryContainer
          : colorScheme.secondaryContainer,
      }}
    >
      {children}
    </View>
  );
};

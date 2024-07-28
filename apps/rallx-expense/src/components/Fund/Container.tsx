import { useTheme } from '@rallx-artis/rallx-mobile-material-you';
import { ReactChild } from '@rallx-artis/react-common-types';
import clsx from 'clsx';
import { View } from 'react-native';

export const Container: React.FC<{ className?: string } & ReactChild> = ({
  className,
  children,
}) => {
  const { colorScheme } = useTheme();

  return (
    <View
      className={clsx('p-6 rounded-lg shadow-md', className)}
      style={{
        backgroundColor: colorScheme.primaryContainer,
      }}
    >
      {children}
    </View>
  );
};

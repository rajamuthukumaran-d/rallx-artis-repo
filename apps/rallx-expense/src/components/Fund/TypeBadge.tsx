import { Text, useTheme } from '@rallx-artis/rallx-mobile-material-you';
import clsx from 'clsx';
import { fontPrimary } from '../../config';

type Props = {
  text?: string;
  className?: string;
  color?: string;
  children?: string;
};

export const TypeBadge: React.FC<Props> = ({
  text,
  className,
  color,
  children,
}) => {
  const { colorScheme } = useTheme();

  return (
    <Text
      className={clsx('text-xs', className)}
      style={{
        color: color || colorScheme.primary,
        fontFamily: fontPrimary.bold,
      }}
    >
      {text ?? children}
    </Text>
  );
};

import React, { useMemo } from 'react';
import { ReactChild } from '@rallx-artis/react-common-types';
import { ScrollView, StyleProp, View } from 'react-native';
import clsx from 'clsx';
import {
  Button,
  PopoverConfirmation,
  useTheme,
} from '@rallx-artis/rallx-mobile-material-you';
import { OnPressCallback } from '@rallx-artis/react-native-common-types';
import { colors } from '../config';

type Props = ReactChild & {
  style?: StyleProp<never>;
  className?: string;
  fab?: any;
};

type ModalContainerProps = Props & {
  onSubmit?: OnPressCallback;
  onDelete?: () => void;
  isLoading?: boolean;
  disabled?: boolean;
  isEdit?: boolean;
};

export const PAGE_CONTAINER_PX = 'px-6';
export const PAGE_CONTAINER_MX = 'mx-6';

export const useThemeBackground = () => {
  const { isDark } = useTheme();

  return useMemo(() => {
    return isDark ? colors.black : colors.white;
  }, [isDark]);
};

export const PageContainer: React.FC<Props> = ({
  children,
  className,
  fab,
  ...rest
}) => {
  const background = useThemeBackground();

  return (
    <View style={{ backgroundColor: background }} className="flex-1">
      <ScrollView className={clsx(PAGE_CONTAINER_PX, className)} {...rest}>
        {children}
      </ScrollView>
      {fab}
    </View>
  );
};

export const ModalContainer: React.FC<ModalContainerProps> = ({
  children,
  className,
  isLoading,
  disabled,
  isEdit,
  onDelete,
  onSubmit,
  style,
}) => {
  const { colorScheme } = useTheme();
  const background = useThemeBackground();

  return (
    <View
      className={clsx('p-6 justify-between h-full', className)}
      style={[{ backgroundColor: background }, style]}
    >
      <ScrollView>{children}</ScrollView>

      {(!!onSubmit || !!onDelete) && (
        <View className="gap-4 mt-6">
          {!!onSubmit && (
            <Button loading={isLoading} disabled={disabled} onPress={onSubmit}>
              Save
            </Button>
          )}

          {!!isEdit && onDelete && (
            <PopoverConfirmation onConfirm={onDelete}>
              <Button
                variant="solid"
                style={{
                  backgroundColor: colorScheme.errorContainer,
                  color: colorScheme.error,
                }}
                loading={isLoading}
                disabled={disabled}
              >
                Delete
              </Button>
            </PopoverConfirmation>
          )}
        </View>
      )}
    </View>
  );
};

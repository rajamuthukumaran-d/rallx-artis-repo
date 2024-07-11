import React from 'react';
import { ReactChild } from '@rallx-artis/react-common-types';
import { ScrollView, StyleProp, View } from 'react-native';
import clsx from 'clsx';
import { Button, useTheme } from '@rallx-artis/rallx-mobile-material-you';
import { OnPressCallback } from '@rallx-artis/react-native-common-types';

type Props = ReactChild & {
  style?: StyleProp<never>;
  className?: string;
};

type ModalContainerProps = Props & {
  onSubmit?: OnPressCallback;
  onDelete?: OnPressCallback;
  isLoading?: boolean;
  isEdit?: boolean;
};

export const PageContainer: React.FC<Props> = ({
  children,
  className,
  ...rest
}) => {
  return (
    <ScrollView className={clsx('px-4', className)} {...rest}>
      {children}
    </ScrollView>
  );
};

export const ModalContainer: React.FC<ModalContainerProps> = ({
  children,
  className,
  isLoading,
  isEdit,
  onDelete,
  onSubmit,
  style,
}) => {
  const { colorScheme } = useTheme();

  return (
    <View
      className={clsx('p-6 justify-between h-full', className)}
      style={[{ backgroundColor: colorScheme.background }, style]}
    >
      <ScrollView>{children}</ScrollView>

      <View className="gap-4 mt-6">
        <Button loading={isLoading} onPress={onSubmit}>
          Save
        </Button>

        {!!isEdit && (
          <Button
            variant="solid"
            style={{
              backgroundColor: colorScheme.errorContainer,
              color: colorScheme.error,
            }}
            loading={isLoading}
            onPress={onDelete}
          >
            Delete
          </Button>
        )}
      </View>
    </View>
  );
};

import { IconButton, Text } from '@rallx-artis/rallx-mobile-material-you';
import { OnPressCallback } from '@rallx-artis/react-native-common-types';
import React from 'react';
import { View } from 'react-native';

type Props = {
  title?: string;
  children?: string;
  icon?: any;
  onPress?: OnPressCallback;
};

export const PageTitle: React.FC<Props> = ({
  children,
  title,
  icon = 'plus',
  onPress,
}) => {
  return (
    <View className="flex-row items-center justify-between gap-3">
      <Text className="text-4xl my-2">{title || children}</Text>
      {!!onPress && (
        <IconButton icon={icon} variant="solid" onPress={onPress} />
      )}
    </View>
  );
};

export default PageTitle;

import { currency } from '@rallx-artis/common-functions';
import { Account, accountType } from '@rallx-artis/rallx-expense-data';
import { Text, useTheme } from '@rallx-artis/rallx-mobile-material-you';
import React from 'react';
import { View } from 'react-native';

type Props = {
  data: Account;
};

export const Wallet: React.FC<Props> = ({ data }) => {
  const { colorScheme } = useTheme();

  return (
    <View
      className="flex-row justify-between items-center p-6 rounded-lg"
      style={{
        backgroundColor: colorScheme.primaryContainer,
      }}
    >
      <View>
        <Text>{data?.name}</Text>
        <Text
          className="text-xs"
          style={{
            color: colorScheme.primary,
          }}
        >
          {accountType.find((f) => f.id === data.account_type)?.name}
        </Text>
      </View>
      <Text>{currency(data?.balance)}</Text>
    </View>
  );
};

export default Wallet;

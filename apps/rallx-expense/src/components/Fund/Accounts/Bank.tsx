import { currency, layouts } from '@rallx-artis/common-functions';
import { Account, accountType } from '@rallx-artis/rallx-expense-data';
import { Text } from '@rallx-artis/rallx-mobile-material-you';
import React from 'react';
import { View } from 'react-native';
import { TypeBadge } from '../TypeBadge';
import { Card } from '../../Card';

type Props = {
  data: Account;
};

export const Bank: React.FC<Props> = ({ data }) => {
  return (
    <Card className={layouts.lrPartition}>
      <View>
        <Text>{data?.name}</Text>
        <TypeBadge>
          {accountType.find((f) => f.id === data.account_type)?.name}
        </TypeBadge>
      </View>
      <Text>{currency(data?.balance)}</Text>
    </Card>
  );
};

export default Bank;

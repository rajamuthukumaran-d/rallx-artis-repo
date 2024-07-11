import { currency } from '@rallx-artis/common-functions';
import { Account, accountType } from '@rallx-artis/rallx-expense-data';
import { Text } from '@rallx-artis/rallx-mobile-material-you';
import React from 'react';
import { View } from 'react-native';
import { Container } from '../Container';
import { layouts } from '../../../mixins';
import { TypeBadge } from '../TypeBadge';

type Props = {
  data: Account;
};

export const Bank: React.FC<Props> = ({ data }) => {
  return (
    <Container className={layouts.lrPartition}>
      <View>
        <Text>{data?.name}</Text>
        <TypeBadge>
          {accountType.find((f) => f.id === data.account_type)?.name}
        </TypeBadge>
      </View>
      <Text>{currency(data?.balance)}</Text>
    </Container>
  );
};

export default Bank;

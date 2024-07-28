import { currency, layouts } from '@rallx-artis/common-functions';
import { Text, useTheme } from '@rallx-artis/rallx-mobile-material-you';
import clsx from 'clsx';
import { View } from 'react-native';
import { colors } from '../../config';
import { NumChar } from '@rallx-artis/common-types';

type Props = {
  income: NumChar;
  expense: NumChar;
};

export const ExpenseStatus: React.FC<Props> = ({ income, expense }) => {
  const { colorScheme } = useTheme();

  return (
    <View className={clsx(layouts.lrPartition)}>
      <Text style={{ color: colors.green }}>{currency(income)}</Text>
      <Text style={{ color: colors.red }}>{currency(expense)}</Text>
      <Text style={{ color: colorScheme.primary }}>{currency(900000000)}</Text>
    </View>
  );
};

export default ExpenseStatus;

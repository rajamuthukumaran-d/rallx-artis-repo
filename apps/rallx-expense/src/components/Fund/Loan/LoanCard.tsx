import { View } from 'react-native';
import { Text, useTheme } from '@rallx-artis/rallx-mobile-material-you';
import { Loan, loanType } from '@rallx-artis/rallx-expense-data';
import { currency, layouts } from '@rallx-artis/common-functions';
import { TypeBadge } from '../TypeBadge';
import { useMemo } from 'react';
import clsx from 'clsx';
import { Card } from '../../Card';
import { colors } from '../../../config';

type Props = {
  data: Loan;
};

export const LoanCard: React.FC<Props> = ({ data }) => {
  const { colorScheme } = useTheme();

  const { payment, interest, totalAmount } = useMemo(() => {
    let payment = 0;
    let interest = 0;
    let totalAmount = data?.total_amount;

    if (data?.payment) {
      payment = data?.payment;

      if (data?.duration) {
        interest = payment * data?.duration - data?.total_amount;
        totalAmount = data?.total_amount + interest;
      }
    } else if (data?.interest && data?.duration) {
      interest = (data?.total_amount * data?.interest * data?.duration) / 100;
      totalAmount = data?.total_amount + interest;
      payment = totalAmount / (data?.duration * 12);
    }

    return { payment, interest, totalAmount };
  }, [data?.duration, data?.interest, data?.payment, data?.total_amount]);

  return (
    <Card>
      <View className={layouts.lrPartition}>
        <View>
          <Text className="text-xl">{data.name}</Text>
          <TypeBadge>
            {loanType?.find((f) => f.id === data.type)?.name}
          </TypeBadge>
        </View>

        <Text style={{ color: colors.red }}>
          {`- ${currency(totalAmount - data?.balance)}`}
        </Text>
      </View>

      <View className="mt-4">
        <View className={layouts.lrPartition}>
          <Text>Payed:</Text>
          <View className={layouts.alignRow}>
            <Text style={{ color: colors.green }}>
              {currency(data?.balance)}
            </Text>
            <Text
              style={{
                color: colorScheme.primary,
              }}
            >{` / ${currency(data?.total_amount + interest)}`}</Text>
          </View>
        </View>
        {!!data?.interest && (
          <View className={clsx(layouts.lrPartition, 'ml-4')}>
            <Text>Loan:</Text>
            <View className={layouts.lrPartition}>
              <Text style={{ color: colorScheme.primary }}>{`${currency(
                data?.total_amount
              )}`}</Text>
            </View>
          </View>
        )}
        {!!data?.interest && (
          <View className={clsx(layouts.lrPartition, 'ml-4')}>
            <Text>Interest:</Text>
            <View className={layouts.lrPartition}>
              <Text
                style={{ color: colorScheme.primary }}
              >{`${data?.interest}%`}</Text>
              {!!interest && (
                <Text style={{ color: colorScheme.primary }}>{` (~ ${currency(
                  interest
                )})`}</Text>
              )}
            </View>
          </View>
        )}
        {!!payment && (
          <View className={clsx(layouts.lrPartition, 'mt-2')}>
            <Text>Payment:</Text>
            <View className={layouts.lrPartition}>
              <Text style={{ color: colors.red }}>
                {`${data?.payment ? '' : '~ '}${currency(payment)}`}
              </Text>
            </View>
          </View>
        )}
      </View>

      {data?.due_date && (
        <View className="mt-4">
          <Text
            className="text-sm"
            style={{
              textAlign: 'center',
              color: colorScheme.primary,
            }}
          >{`Due on ${data?.due_date} of every months`}</Text>
        </View>
      )}
    </Card>
  );
};

export default LoanCard;

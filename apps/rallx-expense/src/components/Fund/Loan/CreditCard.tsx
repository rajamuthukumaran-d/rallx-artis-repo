import { View } from 'react-native';
import { Container } from '../Container';
import { Text, useTheme } from '@rallx-artis/rallx-mobile-material-you';
import { Loan, loanType } from '@rallx-artis/rallx-expense-data';
import { layouts } from '../../../mixins';
import { currency } from '@rallx-artis/common-functions';
import { TypeBadge } from '../TypeBadge';
import { useMemo } from 'react';

type Props = {
  data: Loan;
};

export const CreditCard: React.FC<Props> = ({ data }) => {
  const { colorScheme } = useTheme();

  const { payment, interest, showPayment, showInterest } = useMemo(() => {
    const showPayment = !!data?.min_payment_percentage && !!data?.balance;
    const showInterest = !!data?.interest;

    let payment = 0;
    let interest = 0;

    if (showPayment) {
      payment = (data?.balance * data?.min_payment_percentage) / 100;

      if (showInterest) {
        const balanceAdjustment = data?.balance - payment;
        interest =
          (balanceAdjustment * data?.interest) / 100 + balanceAdjustment;
      }
    }

    return { payment, interest, showPayment, showInterest };
  }, [data?.balance, data?.interest, data?.min_payment_percentage]);

  return (
    <Container>
      <View className={layouts.lrPartition}>
        <View>
          <Text className="text-xl">{data.name}</Text>
          <TypeBadge>
            {loanType?.find((f) => f.id === data.type)?.name}
          </TypeBadge>
        </View>

        <Text>{currency(data?.total_amount - data?.balance)}</Text>
      </View>

      <View className="mt-4">
        <View className={layouts.lrPartition}>
          <Text>Spent:</Text>
          <View className={layouts.alignRow}>
            <Text style={{ color: '#50C878' }}>{currency(data?.balance)}</Text>
            <Text
              style={{
                color: colorScheme.primary,
              }}
            >{` / ${currency(data?.total_amount)}`}</Text>
          </View>
        </View>
        {showPayment && (
          <View className={layouts.lrPartition}>
            <Text>Payment:</Text>
            <View className={layouts.lrPartition}>
              <Text style={{ color: colorScheme.error }}>
                {`~ ${currency(payment)}`}
              </Text>
              {showInterest && (
                <Text style={{ color: '#50C878' }}>{` (+ ${currency(
                  interest
                )})`}</Text>
              )}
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
    </Container>
  );
};

export default CreditCard;

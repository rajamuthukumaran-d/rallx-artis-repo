import { View } from 'react-native';
import { Card } from '../Card';
import {
  IconButton,
  Text,
  useTheme,
} from '@rallx-artis/rallx-mobile-material-you';
import { Expense, ExpenseProcess } from '@rallx-artis/rallx-expense-data';
import { useCallback, useMemo } from 'react';
import { currency, layouts } from '@rallx-artis/common-functions';
import clsx from 'clsx';
import { get, groupBy } from 'lodash';
import { TouchableRipple } from 'react-native-paper';
import { colors, fontPrimary } from '../../config';
import { useRouter } from 'expo-router';
import dayjs from 'dayjs';
import { PAGE_CONTAINER_MX } from '../ScreenLayouts';

type Props = {
  data: Expense[];
  date: string;
};

type ExpenseEntryProps = {
  data: Expense[];
};

type TransactionObj = {
  [key: string]: Expense[];
};

export const ExpenseCard: React.FC<Props> = ({ data, date }) => {
  const { colorScheme, isDark } = useTheme();
  const router = useRouter();

  const contribution = useMemo(() => {
    const { income, expense } = data.reduce(
      (acc, cur) => {
        return {
          ...acc,
          [cur.type]:
            (acc?.[cur.type as ExpenseProcess] || 0) + cur.transaction,
        };
      },
      { income: 0, expense: 0 }
    );

    return income - expense;
  }, [data]);

  const formattedExp: TransactionObj = useMemo(() => {
    return groupBy(data, (value) => value?.category?.name || 'Other');
  }, [data]);

  const categories = useMemo(() => {
    return Object.keys(formattedExp || {});
  }, [formattedExp]);

  const transactions = useMemo(() => {
    return categories.reduce((acc, category) => {
      return {
        ...acc,
        [category]: groupBy(
          formattedExp[category],
          (value) => value.transaction_id
        ),
      };
    }, {});
  }, [categories, formattedExp]);

  // -----------------------------------------------------------------------

  const openExpense = useCallback(
    (data?: Expense) => {
      let params = {};

      if (data) {
        params = {
          existingData: JSON.stringify(data),
        };
      } else {
        params = {
          date,
        };
      }

      router.push({
        pathname: 'AddExpense',
        params,
      });
    },

    // eslint-disable-next-line react-hooks/exhaustive-deps
    [date]
  );

  return (
    <Card
      backgroundColor={
        isDark ? colorScheme.background : colorScheme.secondaryContainer
      }
      className={clsx('mb-6', PAGE_CONTAINER_MX)}
    >
      <View className={layouts.lrPartition}>
        <View className={clsx(layouts.alignRow, 'gap-2')}>
          <Text className="text-2xl">{dayjs(date).format('DD dddd')}</Text>
          <IconButton
            icon="plus"
            variant="solid"
            size={16}
            color={!isDark ? colorScheme.primaryContainer : undefined}
            style={
              !isDark
                ? {
                    backgroundColor: colorScheme.primary,
                  }
                : undefined
            }
            onPress={() => openExpense()}
          />
        </View>

        <Text style={{ color: contribution >= 0 ? colors.green : colors.red }}>
          {currency(contribution)}
        </Text>
      </View>

      <View>
        {Object.keys(transactions).map((category) => (
          <View key={category} className="mt-4">
            <Text
              className="mb-4"
              style={{
                fontFamily: fontPrimary.bold,
                color: colorScheme.primary,
              }}
            >
              {category}
            </Text>

            <View className="gap-2">
              {Object.keys(get(transactions, category, {})).map(
                (transaction_id) => (
                  <ExpenseEntry
                    key={transaction_id}
                    data={get(
                      transactions,
                      `${category}.${transaction_id}`,
                      []
                    )}
                  />
                )
              )}
            </View>
          </View>
        ))}
      </View>
    </Card>
  );
};

const ExpenseEntry: React.FC<ExpenseEntryProps> = ({ data }) => {
  const { colorScheme } = useTheme();
  const router = useRouter();

  const expenseDetails = data[0];
  const hasMoreTransactions = data.length > 1;

  const contribution = useMemo(() => {
    return data.reduce((acc, expense) => {
      if (expense.type === 'income') {
        return (acc += expense.transaction);
      } else {
        return (acc -= expense.transaction);
      }
    }, 0);
  }, [data]);

  const updateExpense = useCallback(() => {
    if (data?.length) {
      const formattedData = {
        ...data[0],
        accounts: data?.map((expense) => ({
          account: expense?.account?.id,
          loan: expense?.loan?.id,
          amount: expense.transaction,
          process: expense.type,
          isLoan: !!expense?.loan?.id,
        })),
      };

      router.push({
        pathname: 'AddExpense',
        params: {
          existingData: JSON.stringify(formattedData),
        },
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data]);

  return (
    <View>
      <TouchableRipple className="mb-2" onPress={updateExpense}>
        <View>
          <View className={layouts.lrPartition}>
            <Text maxLength={36}>{expenseDetails.name}</Text>
            <Text
              style={{
                color: contribution >= 0 ? colors.green : colors.red,
              }}
            >
              {currency(contribution)}
            </Text>
          </View>

          <View className={clsx('gap-1')}>
            {data?.map((exp) => (
              <View key={exp.id} className={clsx(layouts.lrPartition)}>
                <Text
                  className="text-xs"
                  style={{ color: colorScheme.primary }}
                >
                  {exp?.account?.name || exp?.loan?.name}
                </Text>
                {hasMoreTransactions && (
                  <Text
                    className="text-xs"
                    style={{
                      color: exp.type === 'income' ? colors.green : colors.red,
                    }}
                  >
                    {currency(exp.transaction)}
                  </Text>
                )}
              </View>
            ))}
          </View>
        </View>
      </TouchableRipple>
    </View>
  );
};

export default ExpenseCard;

import React, { useMemo, useState } from 'react';
import {
  PAGE_CONTAINER_PX,
  useThemeBackground,
} from '../../components/ScreenLayouts';
import {
  Dimensions,
  ListRenderItemInfo,
  View,
  VirtualizedList,
} from 'react-native';
import { AddExpenseButton, ExpenseCard } from '../../components/Expense';
import ExpenseStatus from '../../components/Expense/ExpenseStatus';
import MonthPicker from '../../components/MonthPicker';
import { IconButton } from '@rallx-artis/rallx-mobile-material-you';
import { layouts } from '@rallx-artis/common-functions';
import { useMountEffect } from '@rallx-artis/react-native-hook';
import dayjs from 'dayjs';
import { useDatabase } from '../../data';
import {
  Expense as IExpense,
  TransactionBalance,
} from '@rallx-artis/rallx-expense-data';
import { groupBy } from 'lodash';
import clsx from 'clsx';

type TransactionObj = {
  [key: string]: IExpense[];
};

export const Expense: React.FC = () => {
  const database = useDatabase();
  const background = useThemeBackground();

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [currentDate, setCurrentDate] = useState<Date>(new Date());
  const [transactions, setTransactions] = useState<TransactionObj>({});
  const [balance, setBalance] = useState<TransactionBalance>({
    income: 0,
    expense: 0,
  });
  const [isLoading, setLoading] = useState(false);

  const days = useMemo(() => {
    return Object.keys(transactions || {});
  }, [transactions]);

  // -------------------- Database ops -------------------------------------

  const getExpense = () => {
    database.expenseRepo
      .getExpense({
        setLoading,
        filter: {
          date: {
            startDate: dayjs(currentDate).startOf('M').toISOString(),
            endDate: dayjs(currentDate).endOf('M').toISOString(),
          },
        },
      })
      .then((res) => {
        const formatted = groupBy(res, (value) => {
          return dayjs(value.date)
            .hour(0)
            .minute(0)
            .second(0)
            .millisecond(0)
            .toISOString();
        });

        const sorted: TransactionObj = {};
        Object.keys(formatted || {})
          .sort()
          .forEach((key) => {
            sorted[key] = formatted[key];
          });

        setTransactions(sorted);
      });
  };

  const getBalance = async () => {
    const res = await database.expenseRepo.getBalance({
      date: {
        startDate: dayjs(currentDate).startOf('M').toISOString(),
        endDate: dayjs(currentDate).endOf('M').toISOString(),
      },
    });
    setBalance({
      income: res.income || 0,
      expense: res.expense || 0,
    });
  };

  // ------------------------- Events -------------------------------------

  useMountEffect(() => {
    getExpense();
    getBalance();
  }, [currentDate]);

  return (
    <View style={{ backgroundColor: background }} className={clsx('flex-1')}>
      <View>
        <View className={clsx(layouts.lrPartition, PAGE_CONTAINER_PX)}>
          <MonthPicker />
          <IconButton icon="filter" />
        </View>

        <View className={clsx('my-4', PAGE_CONTAINER_PX)}>
          <ExpenseStatus income={balance.income} expense={balance.expense} />
        </View>

        <View>
          {!isLoading && !!days?.length && (
            <View
              style={{
                height: Dimensions.get('window').height - 250,
              }}
            >
              <VirtualizedList
                data={days}
                contentContainerStyle={{
                  paddingBottom: 100,
                }}
                initialNumToRender={3}
                getItemCount={(value) => value?.length}
                getItem={(item, index) => item?.[index]}
                keyExtractor={(item) => item}
                renderItem={(vProps: ListRenderItemInfo<string>) => (
                  <ExpenseCard
                    data={transactions[vProps.item]}
                    date={vProps.item}
                  />
                )}
              />
            </View>
          )}
        </View>
      </View>

      <AddExpenseButton />
    </View>
  );
};

export default Expense;

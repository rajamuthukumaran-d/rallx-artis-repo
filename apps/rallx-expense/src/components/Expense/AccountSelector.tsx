import { layouts } from '@rallx-artis/common-functions';
import { optionProps } from '@rallx-artis/common-types';
import {
  Account,
  ExpenseType,
  Loan,
  Transaction,
} from '@rallx-artis/rallx-expense-data';
import {
  Button,
  FormNumberField,
  FormRadioGroup,
  FormSelectField,
  Switch,
  Text,
  useTheme,
} from '@rallx-artis/rallx-mobile-material-you';
import clsx from 'clsx';
import React, { useEffect, useState } from 'react';
import {
  Control,
  FieldErrors,
  useFieldArray,
  UseFormReturn,
} from 'react-hook-form';
import { View } from 'react-native';
import { IconButton } from 'react-native-paper';
import { fontPrimary } from '../../config';

type AccountSectionProps = {
  formProps: {
    control: Control<any>;
    errors: FieldErrors<Transaction>;
    containerProps: any;
    isDisabled: boolean;
  };
  expenseForm: UseFormReturn<any, Record<string, unknown>>;
  accountList: Account[];
  loanList: Loan[];
  loaders: {
    isLoading: boolean;
    isAccountLoading: boolean;
    isLoanLoading: boolean;
  };
};

type TransactionFieldProps = {
  index: number;
  removeAccountField: (index: number) => void;
  hasMultipleTransactions?: boolean;
} & AccountSectionProps;

export const processOptions: optionProps[] = [
  {
    name: 'Credit',
    id: ExpenseType.income,
  },
  {
    name: 'Debit',
    id: ExpenseType.expense,
  },
];

export const AccountSelector: React.FC<AccountSectionProps> = (props) => {
  const { expenseForm } = props || {};

  // ------------------ React hook form initaliztation -------------------

  const { control, getValues } = expenseForm;

  const { fields, remove, append } = useFieldArray({
    name: 'accounts',
    control,
  });

  // -------------------- Array manupulation -------------------------------

  const addAccountField = () => {
    append({
      account: '',
      amount: undefined,
      process: ExpenseType.expense,
    });
  };

  const removeAccountField = (index: number) => {
    const currentSize = getValues('accounts');
    if (currentSize?.length > 1) {
      remove(index);
    }
  };

  // -----------------------------------------------------------------------
  return (
    <View>
      <View className="gap-6">
        {fields?.map((field, index) => (
          <TransactionEntry
            {...props}
            key={field.id}
            index={index}
            removeAccountField={removeAccountField}
            hasMultipleTransactions={fields?.length > 1}
          />
        ))}
      </View>

      <Button
        className="mt-6"
        rightIcon="plus"
        variant="transparent"
        onPress={addAccountField}
      >
        Add Transaction
      </Button>
    </View>
  );
};

const TransactionEntry: React.FC<TransactionFieldProps> = React.memo(
  ({
    expenseForm,
    formProps,
    accountList,
    loanList,
    loaders,
    index,
    removeAccountField,
    hasMultipleTransactions,
  }) => {
    const { colorScheme, themeConfig } = useTheme();

    const { setValue } = expenseForm;
    const path = `accounts.[${index}]`;

    const [isLoan, setLoan] = useState(false);

    const toggleLoan = () => {
      if (isLoan) {
        setValue(`${path}.loan`, '');
      } else {
        setValue(`${path}.account`, '');
      }
      setLoan((prev) => !prev);
    };

    useEffect(() => {
      if (isLoan && loanList?.length === 1) {
        setValue(`${path}.loan`, loanList[0]?.id);
      } else if (!isLoan && accountList?.length === 1) {
        setValue(`${path}.account`, loanList[0]?.id);
      }
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [isLoan]);

    return (
      <View
        className="rounded-3xl shadow-md"
        style={{
          backgroundColor:
            themeConfig.themeMode === 'dark'
              ? colorScheme.backdrop
              : colorScheme.primaryContainer,
        }}
      >
        <View
          className={clsx(
            layouts.lrPartition,
            'ml-4',
            !hasMultipleTransactions && 'm-4'
          )}
        >
          <Text
            style={{
              fontFamily: fontPrimary.bold,
            }}
          >
            {hasMultipleTransactions
              ? `Transaction ${index + 1}`
              : 'Transaction'}
          </Text>

          {hasMultipleTransactions && (
            <IconButton
              icon="close"
              onPress={() => removeAccountField(index)}
            />
          )}
        </View>

        <View className="gap-6 px-4">
          {!isLoan ? (
            <FormSelectField
              name={`${path}.account`}
              label="Account *"
              options={accountList}
              {...formProps}
              loading={loaders.isLoading || loaders.isAccountLoading}
              isRequired
            />
          ) : (
            <FormSelectField
              name={`${path}.loan`}
              label="Loan *"
              options={loanList}
              {...formProps}
              loading={loaders.isLoading || loaders.isLoanLoading}
              isRequired
            />
          )}

          <FormNumberField
            name={`${path}.amount`}
            label="Amount *"
            keyboardType="numeric"
            isRequired
            {...formProps}
          />
        </View>

        <View className="m-4">
          <View className={layouts.lrPartition}>
            <FormRadioGroup
              listDirection="horizontal"
              name={`${path}.process`}
              options={processOptions}
              isRequired
              {...formProps}
            />

            <View>
              <Switch checked={isLoan} onChange={toggleLoan} label="Loan" />
            </View>
          </View>
        </View>
      </View>
    );
  }
);

export default AccountSelector;

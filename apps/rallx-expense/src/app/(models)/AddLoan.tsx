import React, { useEffect, useMemo, useState } from 'react';
import { View } from 'react-native';
import { ModalContainer } from '../../components/ScreenLayouts';
import { useDatabase } from '../../data';
import { useBalanceAction } from '../../GlobalValue/Actions/useBalanceAction';
import { LoanData, loanType, LoanTypes } from '@rallx-artis/rallx-expense-data';
import { useForm } from 'react-hook-form';
import { nullify } from '@rallx-artis/common-functions';
import { useLocalSearchParams, useNavigation } from 'expo-router';
import {
  FormCheckbox,
  FormDatePicker,
  FormNumberField,
  FormSelectField,
  FormTextField,
} from '@rallx-artis/rallx-mobile-material-you';
import { omit } from 'lodash';

export const AddLoan: React.FC = () => {
  const navigation = useNavigation();
  const paramsData = useLocalSearchParams();

  const database = useDatabase();
  const { reload } = useBalanceAction();

  const [accountList, setAccountList] = useState<
    { name: string; id: string }[]
  >([]);
  const [isAccountLoading, setAccountLoading] = useState(false);
  const [isLoading, setLoading] = useState(false);

  const existingData = useMemo(() => {
    return (
      paramsData?.existingData && JSON.parse(paramsData?.existingData as string)
    );
  }, [paramsData?.existingData]);

  // React hook form initaliztation ----------------------------
  const initData: LoanData = {
    name: existingData?.name || '',
    type: (existingData?.type as LoanTypes) || LoanTypes.EMI,
    balance: `${existingData?.balance ?? ''}`,
    total_amount: `${existingData?.total_amount ?? ''}`,
    interest: `${existingData?.interest ?? ''}`,
    fees: `${existingData?.fees ?? ''}`,
    account: `${existingData?.account ?? ''}`,
    category: `${existingData?.category ?? ''}`,
    payment: `${existingData?.payment ?? ''}`,
    min_payment_percentage: `${existingData?.min_payment_percentage ?? ''}`,
    duration: `${existingData?.duration ?? ''}`,
    default_reward_point: `${existingData?.default_reward_point ?? ''}`,
    description: existingData?.description || '',
    is_reloadable: existingData?.is_reloadable ?? false,
    is_autopay: existingData?.is_autopay ?? false,
    round_off_reward: existingData?.round_off_reward ?? true,
    due_date: `${existingData?.due_date ?? ''}`,
    opened_date: existingData?.opened_date ?? undefined,
  };

  const {
    control,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm({
    defaultValues: initData,
  });

  const formProps = {
    control,
    errors,
    containerProps: { mb: 5 },
    loading: isLoading,
  };

  // -------------------- Database Variables -------------------------------------

  const selectedLoanType = watch('type');
  const isRevolvingAccount = watch('is_reloadable');

  const showDuration =
    selectedLoanType !== LoanTypes.credit_card && !isRevolvingAccount;
  const showPayment = selectedLoanType !== LoanTypes.credit_card;
  const showAnnualFee = selectedLoanType === LoanTypes.credit_card;
  const showIsRevolving = selectedLoanType !== LoanTypes.credit_card;
  const showMinPaymentPercentage = selectedLoanType === LoanTypes.credit_card;

  // -------------------- Database ops -------------------------------------

  const getAccounts = () => {
    database.accountRepo
      .getAllAccounts({ setLoading: setAccountLoading })
      .then((res) =>
        setAccountList(
          res.map((acc) => ({
            name: acc.name,
            id: acc.id,
          }))
        )
      );
  };

  const addLoan = (data: LoanData) => {
    const formattedData = formatData(data);

    database.loanRepo.addLoan(formattedData).then(() => {
      reload();
      navigation.goBack();
    });
  };

  const updateLoan = (data: LoanData) => {
    const formattedData = formatData(data);

    database.loanRepo
      .updateLoan(existingData?.id, formattedData, { setLoading })
      .then(() => {
        reload();
        navigation.goBack();
      });
  };

  const deleteAccount = () => {
    if (existingData) {
      database.loanRepo
        .removeLoan(existingData?.id, { setLoading })
        .then(() => {
          reload();
          navigation.goBack();
        });
    }
  };

  // ------------------------- Events -------------------------------------

  useEffect(() => {
    getAccounts();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // -----------------------------------------------------------------------

  const onSubmit = (data: LoanData) => {
    const filteredData = nullify(data);
    if (existingData) {
      updateLoan(filteredData);
    } else {
      addLoan(filteredData);
    }
  };

  const formatData = (data: LoanData): LoanData => {
    const clearIfDataInvalid = (isValid: boolean, validateData: any) => {
      return isValid ? validateData : undefined;
    };

    return {
      ...data,
      payment: clearIfDataInvalid(showPayment, data?.payment),
      fees: clearIfDataInvalid(showAnnualFee, data?.fees),
      is_reloadable: showIsRevolving ? data?.is_reloadable : true,
      min_payment_percentage: clearIfDataInvalid(
        showMinPaymentPercentage,
        data?.min_payment_percentage
      ),
    };
  };

  const errMsg = {
    dueDate: 'Invalid due date, the date should be between 1 and 28',
  };

  return (
    <ModalContainer
      isLoading={isLoading}
      isEdit={!!existingData}
      onDelete={deleteAccount}
      onSubmit={handleSubmit(onSubmit)}
    >
      <View className="gap-6">
        <FormTextField name="name" label="Name *" isRequired {...formProps} />

        <FormSelectField
          name="type"
          label="loan Type"
          isRequired
          options={loanType}
          {...formProps}
        />

        <FormSelectField
          name="account"
          label="Account"
          options={accountList}
          {...omit(formProps, 'loading')}
          loading={isLoading || isAccountLoading}
          hasClear
        />

        <FormNumberField
          name="balance"
          label={
            selectedLoanType === LoanTypes.credit_card ? 'Spent' : 'Balance'
          }
          keyboardType="numeric"
          {...formProps}
        />

        <FormNumberField
          name="total_amount"
          label="Total Amount *"
          keyboardType="numeric"
          isRequired
          {...formProps}
        />

        {showPayment && (
          <FormNumberField
            name="payment"
            label="Payment"
            keyboardType="numeric"
            {...formProps}
          />
        )}

        {showMinPaymentPercentage && (
          <FormNumberField
            name="min_payment_percentage"
            label="Minimum Payment %"
            keyboardType="numeric"
            {...formProps}
          />
        )}

        <FormNumberField
          name="interest"
          label="Interest %"
          keyboardType="numeric"
          {...formProps}
        />

        {showDuration && (
          <FormNumberField
            name="duration"
            label="Loan Duration (year(s))"
            keyboardType="numeric"
            {...formProps}
          />
        )}

        {showAnnualFee && (
          <FormNumberField
            name="fees"
            label="Annual Fees"
            keyboardType="numeric"
            {...formProps}
          />
        )}

        <FormTextField
          name="due_date"
          label="Due date (DD)"
          keyboardType="numeric"
          rules={{
            min: {
              value: 1,
              message: errMsg.dueDate,
            },
            max: {
              value: 28,
              message: errMsg.dueDate,
            },
          }}
          {...formProps}
        />

        <FormDatePicker name="opened_date" label="Opened Date" {...formProps} />

        <FormTextField
          name="description"
          label="Description"
          multiline
          {...formProps}
        />

        {showIsRevolving && (
          <FormCheckbox mb="2" name="is_reloadable" {...formProps}>
            Is revolving account
          </FormCheckbox>
        )}

        <FormCheckbox name="is_autopay" {...formProps}>
          Has Autopay
        </FormCheckbox>
      </View>
    </ModalContainer>
  );
};

export default AddLoan;

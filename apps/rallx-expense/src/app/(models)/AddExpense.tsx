import { nullify } from '@rallx-artis/common-functions';
import {
  Account,
  Category,
  ExpenseType,
  Loan,
  Transaction,
} from '@rallx-artis/rallx-expense-data';
import {
  FormDatePicker,
  FormSelectField,
  FormTextField,
} from '@rallx-artis/rallx-mobile-material-you';
import { useMountEffect } from '@rallx-artis/react-native-hook';
import { isEmpty, omit } from 'lodash';
import { useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { View } from 'react-native';
import { useBalanceAction } from '../../GlobalValue/Actions/useBalanceAction';
import { useDatabase } from '../../data';
import { useLocalSearchParams, useNavigation } from 'expo-router';
import { ModalContainer } from '../../components/ScreenLayouts';
import { AccountSelector } from '../../components/Expense';

const AddExpense: React.FC = () => {
  const navigation = useNavigation();
  const paramsData = useLocalSearchParams();

  const database = useDatabase();
  const { reload } = useBalanceAction();

  const [accountList, setAccountList] = useState<Account[]>([]);
  const [loanList, setLoanList] = useState<Loan[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);

  // loaders
  const [isLoading, setLoading] = useState(false);
  const [isAccountLoading, setAccountLoading] = useState(false);
  const [isLoanLoading, setLoanLoading] = useState(false);
  const [isCategoriesLoading, setCategoriesLoading] = useState(false);

  const existingData = useMemo(() => {
    return (
      paramsData?.existingData && JSON.parse(paramsData?.existingData as string)
    );
  }, [paramsData?.existingData]);

  const isEdit = useMemo(() => {
    if (isEmpty(omit(existingData, 'date'))) {
      return false;
    }
    return true;
  }, [existingData]);

  // ------------------ React hook form initaliztation -------------------
  const initData: Transaction = {
    name: existingData?.name || '',
    category: existingData?.category?.id || '',
    accounts: [
      {
        account: '',
        amount: '',
        process: ExpenseType.expense,
      },
    ],
    date: paramsData?.date || existingData?.date || new Date(),
    description: existingData?.description || '',
  };

  const expenseForm = useForm({
    defaultValues: initData,
  });

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = expenseForm;

  const formProps = {
    control,
    errors,
    containerProps: { mb: 5 },
    isDisabled: isLoading,
  };

  // -------------------- Database ops -------------------------------------

  const getAccounts = () => {
    database.accountRepo
      .getAllAccounts({ setLoading: setAccountLoading })
      .then((res) => setAccountList(res));
  };

  const getLoan = () => {
    database.loanRepo
      .getAllLoans({
        setLoading: setLoanLoading,
        canUseToPay: true,
      })
      .then((res) => setLoanList(res));
  };

  const getCategories = () => {
    database.categoryRepo
      .getAllCategories({
        setLoading: setCategoriesLoading,
      })
      .then((res) => {
        if (res?.length) {
          setCategories(res);
        }
      });
  };

  const addExpense = (data: Transaction) => {
    database.expenseRepo.addExpense(data, { setLoading }).then(() => {
      reload();
      navigation.goBack();
    });
  };

  // -----------------------------------------------------------------------

  const onSubmit = (data: Transaction) => {
    const formattedData = nullify(data);
    if (isEdit) {
      // updateExpense(formattedData)
    } else {
      addExpense(formattedData);
    }
  };

  // ------------------------- Events -------------------------------------

  useMountEffect(() => {
    getAccounts();
    getLoan();
    getCategories();
  }, []);

  // -----------------------------------------------------------------------

  const loaders = {
    isLoading,
    isAccountLoading,
    isLoanLoading,
  };

  const isLoadingInProgress = isLoading || isAccountLoading || isLoanLoading;

  return (
    <ModalContainer
      isLoading={isLoadingInProgress}
      onSubmit={handleSubmit(onSubmit)}
    >
      <View className="gap-6">
        <FormTextField name="name" label="Name *" isRequired {...formProps} />
        <FormDatePicker isRequired name="date" label="Date *" {...formProps} />

        <FormSelectField
          name="category"
          label="Category *"
          options={categories}
          {...formProps}
          loading={isLoading || isCategoriesLoading}
          isRequired
        />

        <AccountSelector
          accountList={accountList}
          loanList={loanList}
          expenseForm={expenseForm}
          formProps={formProps}
          loaders={loaders}
        />

        <FormTextField
          multiline
          name="description"
          label="Description"
          {...formProps}
        />
      </View>
    </ModalContainer>
  );
};

export default AddExpense;

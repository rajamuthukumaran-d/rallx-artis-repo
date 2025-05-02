import {
  FormCheckbox,
  FormNumberField,
  FormSelectField,
  FormTextField,
} from '@rallx-artis/rallx-mobile-material-you';
import { useForm } from 'react-hook-form';
import { View } from 'react-native';
import { useDatabase } from '../../data';
import { useMemo, useState } from 'react';
import {
  AccountData,
  accountType,
  AccountTypes,
} from '@rallx-artis/rallx-expense-data';
import { nullify } from '@rallx-artis/common-functions';
import { router, useLocalSearchParams, useNavigation } from 'expo-router';
import { useMountEffect } from '@rallx-artis/react-native-hook';
import { ModalContainer } from '../../components/ScreenLayouts';
import { useBalanceAction } from '../../GlobalValue/Actions/useBalanceAction';

const AddAccount: React.FC = () => {
  const paramsData = useLocalSearchParams();
  const navigation = useNavigation();
  const database = useDatabase();
  const { reload } = useBalanceAction();

  const [isLoading, setLoading] = useState(false);

  const existingData = useMemo(() => {
    return (
      paramsData?.existingData && JSON.parse(paramsData?.existingData as string)
    );
  }, [paramsData?.existingData]);

  // React hook form initaliztation ----------------------------
  const initData: AccountData = {
    name: existingData?.name || '',
    account_type: existingData?.account_type || AccountTypes.bank,
    balance: `${existingData?.balance ?? ''}`,
    min_balance: `${existingData?.min_balance ?? ''}`,
    description: existingData?.description || '',
    include_in_bal: existingData?.include_in_bal ?? true,
  };

  const {
    control,
    handleSubmit,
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

  // -------------------- Database ops -------------------------------------

  const addAccount = (data: AccountData) => {
    database.accountRepo.addAccount(data).then(() => {
      reload();
      router.back();
    });
  };

  const updateAccount = (data: AccountData) => {
    database.accountRepo
      .updateAccount(existingData.id, data, { setLoading })
      .then(() => {
        reload();
        router.back();
      });
  };

  const deleteAccount = () => {
    if (existingData) {
      database.accountRepo
        .removeAccount(existingData?.id, { setLoading })
        .then(() => {
          reload();
          router.back();
        });
    }
  };

  // -----------------------------------------------------------------------

  const onSubmit = (data: AccountData) => {
    const filteredData = nullify(data);
    if (existingData) {
      updateAccount(filteredData);
    } else {
      addAccount(filteredData);
    }
  };

  useMountEffect(() => {
    if (existingData) {
      navigation.setOptions({
        title: 'Update Account',
      });
    }
  }, []);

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
          name="account_type"
          label="Account Type"
          isRequired
          options={accountType}
          {...formProps}
        />

        <FormNumberField
          name="balance"
          label="Balance"
          keyboardType="numeric"
          {...formProps}
        />

        <FormNumberField
          name="min_balance"
          label="Minimum Balance"
          keyboardType="numeric"
          {...formProps}
        />

        <FormTextField
          multiline
          name="description"
          label="Description"
          {...formProps}
        />

        <FormCheckbox name="include_in_bal" {...formProps}>
          Include in balance
        </FormCheckbox>
      </View>
    </ModalContainer>
  );
};

export default AddAccount;

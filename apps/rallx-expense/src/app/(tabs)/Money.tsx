/* eslint-disable @typescript-eslint/no-explicit-any */
import { View } from 'react-native';
import { PageContainer } from '../../components/ScreenLayouts';
import { router } from 'expo-router';
import { useMountEffect } from '@rallx-artis/react-native-hook';
import { useCallback, useState } from 'react';
import { useDatabase } from '../../data';
import { Account, AccountTypes, Loan } from '@rallx-artis/rallx-expense-data';
import { Bank, ListContainer, Wallet } from '../../components/Accounts';

const Accounts: React.FC = () => {
  const database = useDatabase();

  const [accountList, setAccountList] = useState<{ [key: string]: Account[] }>(
    {}
  );
  const [loanList, setLoanList] = useState<{ [key: string]: Loan[] }>({});

  const [isAccountLoading, setAccountLoading] = useState(false);
  const [isLoanLoading, setLoanLoading] = useState(false);

  // -------------------- Database ops -------------------------------------

  const getAccounts = () => {
    database.accountRepo
      .getAllAccounts({ setLoading: setAccountLoading })
      .then((res) => {
        const formattedRes = res.reduce((a: any, acc) => {
          const accType = acc.account_type;
          return {
            ...a,
            [accType]: [...(a?.[accType] || []), acc],
          };
        }, {});
        console.log(res);
        setAccountList(formattedRes);
      });
  };

  const getLoans = () => {
    database.loanRepo
      .getAllLoans({ setLoading: setLoanLoading })
      .then((res) => {
        const formattedRes = res.reduce((a: any, loan) => {
          const loanType = loan.type;
          return {
            ...a,
            [loanType]: [...(a?.[loanType] || []), loan],
          };
        }, {});
        setLoanList(formattedRes);
      });
  };

  // -----------------------------------------------------------------------

  const openData = useCallback((data: Account | Loan, isLoan?: boolean) => {
    router.push({
      pathname: 'AddAccount',
      params: { existingData: JSON.stringify(data) },
    });
  }, []);

  const renderData = useCallback(
    (fundType: string, data: Account | Loan, isLoan?: boolean) => {
      if (isLoan) {
        switch (fundType) {
          default:
            return <></>;
        }
      }

      switch (fundType) {
        case AccountTypes.bank:
          return <Bank data={data as Account} />;
        case AccountTypes.wallet:
        case AccountTypes.appCredit:
          return <Wallet data={data as Account} />;
        default:
          return <Bank data={data as Account} />;
      }
    },
    []
  );

  // ------------------------- Events -------------------------------------

  useMountEffect(() => {
    getAccounts();
    getLoans();
  }, []);

  return (
    <PageContainer>
      <View className="gap-8 mb-8">
        <ListContainer
          data={accountList}
          title="Accounts"
          onAddPressed={() => router.push('AddAccount')}
          onCardPressed={openData}
          renderData={renderData}
        />
        <ListContainer
          data={loanList}
          title="Loans"
          onAddPressed={() => router.push('AddAccount')}
          onCardPressed={openData}
          renderData={renderData}
        />
      </View>
    </PageContainer>
  );
};

export default Accounts;

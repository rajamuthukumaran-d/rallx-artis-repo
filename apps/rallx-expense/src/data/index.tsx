import React, {
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { DataSource } from 'typeorm';
import { AuthObject, useAuth } from '../context/Authendication';
// import { MoneyLoader } from '../components/FullscreenLoader'
import { ReactChild } from '@rallx-artis/react-common-types';
import { AccountController } from './controller/account';
import { CategoryController } from './controller/category';
import { ExpenseController } from './controller/expense';
import { LoanController } from './controller/loan';
import { Account } from './entities/account';
import { Category } from './entities/category';
import { Expense } from './entities/expense';
import { Loan } from './entities/loan';
import { logError } from '@rallx-artis/common-functions';
import { Text, View } from 'react-native';

export type DataConn = {
  accountRepo: AccountController;
  expenseRepo: ExpenseController;
  loanRepo: LoanController;
  categoryRepo: CategoryController;
  conn: DataSource | null;
};

export type RepoData = {
  conn: DataSource;
  authInfo: AuthObject;
};

const DataConn = React.createContext<DataConn>({} as DataConn);

const DataProvider: React.FC<ReactChild> = ({
  children,
}): React.ReactElement => {
  const [conn, setConn] = useState<DataSource | null>(null);
  const authInfo = useAuth();

  const repoData: RepoData = useMemo(
    () => ({
      conn: conn!,
      authInfo,
    }),
    [conn, authInfo]
  );

  const connect = useCallback(async () => {
    try {
      const res = new DataSource({
        type: 'better-sqlite3',
        database: `rallx_expense.db`,
        // eslint-disable-next-line global-require
        driver: require('better-sqlite3'),
        entities: [Account, Expense, Loan, Category],
        synchronize: true,
        logging: true,
      });

      res
        .initialize()
        .then(() => {
          setConn(res);
        })
        .catch((err) => logError(err));
    } catch (e) {
      logError(e);
      setConn(null);
    }
  }, []);

  useEffect(() => {
    if (!conn) {
      connect();
    }

    return () => conn && (conn.destroy() as any);
  }, [conn, connect]);

  const repos = useMemo(() => {
    if (conn) {
      return {
        accountRepo: new AccountController(repoData),
        expenseRepo: new ExpenseController(repoData),
        loanRepo: new LoanController(repoData),
        categoryRepo: new CategoryController(repoData),
        conn,
      };
    }

    return undefined;
  }, [conn, repoData]);

  if (!conn) {
    // return <MoneyLoader />
    return (
      <View>
        <Text>Loading...</Text>
      </View>
    );
  }

  return <DataConn.Provider value={repos!}>{children}</DataConn.Provider>;
};

export const useDatabase = () => {
  const conn = useContext(DataConn);

  return conn;
};

export default DataProvider;

import { NumChar } from '@rallx-artis/common-types';
import { AccountTypes } from '../constants/account';

export type AccountData = {
  name: string;
  account_type: AccountTypes;
  balance?: NumChar;
  min_balance?: NumChar;
  description?: string;
  include_in_bal?: boolean;
};

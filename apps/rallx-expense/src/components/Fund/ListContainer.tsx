import {
  Account,
  accountType,
  Loan,
  loanType,
} from '@rallx-artis/rallx-expense-data';
import { Text, useTheme } from '@rallx-artis/rallx-mobile-material-you';
import { OnPressCallback } from '@rallx-artis/react-native-common-types';
import { View } from 'react-native';
import PageTitle from '../PageTitle';
import { TouchableRipple } from 'react-native-paper';
import { fontPrimary } from '../../config';

type Props = {
  title: string;
  data: Record<string, (Account | Loan)[]>;
  renderData: any;
  onCardPressed: any;
  onAddPressed: OnPressCallback;
  isLoan?: boolean;
};

export const ListContainer: React.FC<Props> = ({
  data,
  onCardPressed,
  renderData,
  onAddPressed,
  title,
  isLoan,
}) => {
  const { colorScheme } = useTheme();

  return (
    <View>
      <PageTitle onPress={onAddPressed}>{title}</PageTitle>

      <View className="gap-6">
        {Object.keys(data).map((fundTypeName) => (
          <View key={fundTypeName}>
            <Text
              className="mb-4"
              style={{
                fontFamily: fontPrimary.bold,
                color: colorScheme.primary,
              }}
            >
              {
                (isLoan ? loanType : accountType).find(
                  (f) => f.id === fundTypeName
                )?.name
              }
            </Text>

            <View className="gap-4">
              {data[fundTypeName].map((fund) => (
                <TouchableRipple
                  key={fund.id}
                  onPress={() => onCardPressed(fund, isLoan)}
                >
                  {renderData(fundTypeName, fund, isLoan)}
                </TouchableRipple>
              ))}
            </View>
          </View>
        ))}
      </View>
    </View>
  );
};

export default ListContainer;

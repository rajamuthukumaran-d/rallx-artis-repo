import { Link } from 'expo-router';
import { FAB } from '@rallx-artis/rallx-mobile-material-you';
import { View } from 'react-native';

export const AddExpenseButton: React.FC = () => {
  return (
    <View
      className="absolute m-8 right-0"
      style={{
        bottom: 0,
      }}
    >
      <Link href="AddExpense">
        <FAB variant="secondary" icon="plus" />
      </Link>
    </View>
  );
};

export default AddExpenseButton;

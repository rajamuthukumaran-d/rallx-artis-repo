import { Button, Text } from 'rallx-mobile-material-you';
import { View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const Expense: React.FC = () => {
  return (
    <SafeAreaView>
      <Text>Account</Text>
      <Button onPress={() => {}}>Click me</Button>
    </SafeAreaView>
  );
};

export default Expense;

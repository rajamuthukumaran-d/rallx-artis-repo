import { Text } from '@rallx-artis/rallx-mobile-material-you';
import { PageContainer } from '../../components/ScreenLayouts';
import { Link } from 'expo-router';
import { MaterialIcons } from '@expo/vector-icons';

const Settings: React.FC = () => {
  return (
    <PageContainer title="Settings">
      <Link href="AddCategory">
        <>
          <MaterialIcons name="category" size={24} color="black" />
          <Text className="text-xl">Category</Text>
        </>
      </Link>
    </PageContainer>
  );
};

export default Settings;

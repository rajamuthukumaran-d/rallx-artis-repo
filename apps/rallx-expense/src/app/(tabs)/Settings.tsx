import { MenuButton } from '@rallx-artis/rallx-mobile-material-you';
import { PageContainer } from '../../components/ScreenLayouts';
import { useRouter } from 'expo-router';
import { Entypo } from '@expo/vector-icons';
import { View } from 'react-native';
import PageTitle from '../../components/PageTitle';

const Settings: React.FC = () => {
  const router = useRouter();

  return (
    <PageContainer>
      <PageTitle>Settings</PageTitle>

      <View className="gap-4 mt-8">
        <MenuButton
          title="Category"
          icon="category"
          onPress={() => router.push('AddCategory')}
        />
        <MenuButton
          title="Theme"
          icon="format-paint"
          onPress={() => router.push('Theme')}
        />
        <MenuButton
          title="Data"
          iconComponent={Entypo}
          icon="database"
          onPress={() => router.push('AddCategory')}
        />
        <MenuButton
          title="Error Logs"
          iconComponent={Entypo}
          icon="bug"
          onPress={() => router.push('AddCategory')}
        />
      </View>
    </PageContainer>
  );
};

export default Settings;

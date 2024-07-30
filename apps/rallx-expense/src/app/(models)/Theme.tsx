import { useCallback, useMemo, useState } from 'react';
import { View } from 'react-native';
import { useThemeAction } from '../../GlobalValue';
import {
  RadioButtons,
  RadioButtonsOption,
  Text,
  TextField,
  Toaster,
  useTheme,
  useToaster,
} from '@rallx-artis/rallx-mobile-material-you';
import { isDynamicThemeSupported } from '@pchmn/expo-material3-theme';
import { accentColors, fontPrimary } from '../../config';
import { ModalContainer } from '../../components/ScreenLayouts';

export const Theme: React.FC = () => {
  const { colorScheme } = useTheme();
  const { updateTheme, accent: currentAccent } = useThemeAction();
  const { toasterConfig, setToaster } = useToaster();

  const [accent, setAccent] = useState(currentAccent);

  const colors = useMemo(() => {
    const formatted: RadioButtonsOption[] = accentColors.map((color) => ({
      id: color.color,
      name: color.name,
      icon: (
        <View
          className="h-4 w-4 rounded"
          style={{ backgroundColor: color.color }}
        />
      ),
    }));

    if (isDynamicThemeSupported) {
      formatted.push({
        id: '',
        name: 'System color',
      });
    }

    return formatted;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSubmit = useCallback(() => {
    const hexColorRegex = /^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/;

    if (
      hexColorRegex.test(accent) ||
      (isDynamicThemeSupported && accent === '')
    ) {
      updateTheme(accent);
    } else {
      setToaster({
        message: 'Invalid color code. Please enter a valid hex color.',
        variant: 'error',
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [accent]);

  return (
    <ModalContainer onSubmit={handleSubmit}>
      <Text
        style={{ fontFamily: fontPrimary.bold, color: colorScheme.primary }}
        className="text-3xl mb-6"
      >
        Select Accent:
      </Text>
      <View className="gap-4">
        <RadioButtons
          value={accent}
          options={colors}
          onChange={(value) => setAccent(value)}
        />
        <TextField
          value={accent}
          onChangeText={(value) => setAccent(value)}
          placeholder="Custom Theme"
          maxLength={7}
        />
      </View>
      <Toaster {...toasterConfig} />
    </ModalContainer>
  );
};

export default Theme;

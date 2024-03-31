import { useFonts } from 'expo-font';

export const usePoppins = () => {
  const fontDetails = useFonts({
    poppins: require('../../../../../assets/fonts/poppins/Poppins-Regular.ttf'),
    poppins_medium: require('../../../../../assets/fonts/poppins/Poppins-Medium.ttf'),
    poppins_semibold: require('../../../../../assets/fonts/poppins/Poppins-SemiBold.ttf'),
    poppins_bold: require('../../../../../assets/fonts/poppins/Poppins-Bold.ttf'),
    poppins_extrabold: require('../../../../../assets/fonts/poppins/Poppins-ExtraBold.ttf'),
    poppins_black: require('../../../../../assets/fonts/poppins/Poppins-Black.ttf'),
    poppins_thin: require('../../../../../assets/fonts/poppins/Poppins-Thin.ttf'),
    poppins_light: require('../../../../../assets/fonts/poppins/Poppins-Light.ttf'),
    poppins_italic: require('../../../../../assets/fonts/poppins/Poppins-Italic.ttf'),
    poppins_medium_italic: require('../../../../../assets/fonts/poppins/Poppins-MediumItalic.ttf'),
    poppins_semibold_italic: require('../../../../../assets/fonts/poppins/Poppins-SemiBoldItalic.ttf'),
    poppins_bold_italic: require('../../../../../assets/fonts/poppins/Poppins-BoldItalic.ttf'),
    poppins_extrabold_italic: require('../../../../../assets/fonts/poppins/Poppins-ExtraBoldItalic.ttf'),
    poppins_black_italic: require('../../../../../assets/fonts/poppins/Poppins-BlackItalic.ttf'),
  });

  return fontDetails;
};

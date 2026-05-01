import { Platform } from 'react-native';

export const fonts = {
  regular: Platform.select({ ios: 'System', android: 'Roboto', default: 'System' }),
  medium:  Platform.select({ ios: 'System', android: 'Roboto', default: 'System' }),
  bold:    Platform.select({ ios: 'System', android: 'Roboto', default: 'System' }),
};

export const fontWeights = {
  regular: '400' as const,
  medium:  '500' as const,
  semibold:'600' as const,
  bold:    '700' as const,
};

export const fontSizes = {
  xs:   11,
  sm:   13,
  base: 15,
  md:   17,
  lg:   20,
  xl:   24,
  xxl:  32,
  hero: 42,
};

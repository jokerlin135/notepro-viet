import type { TextStyle } from 'react-native';

const fontFamily = {
  bold: 'NotoSans-Bold',
  medium: 'NotoSans-Medium',
  regular: 'NotoSans-Regular',
  semibold: 'NotoSans-SemiBold',
} as const;

export const typography = {
  noteTitle: {
    fontFamily: fontFamily.bold,
    fontSize: 16,
    lineHeight: 24,
  },
  noteBody: {
    fontFamily: fontFamily.regular,
    fontSize: 13,
    lineHeight: 20,
  },
  appBarTitle: {
    fontFamily: fontFamily.bold,
    fontSize: 18,
    lineHeight: 26,
  },
  helperText: {
    fontFamily: fontFamily.regular,
    fontSize: 12,
    lineHeight: 18,
  },
} satisfies Record<'noteTitle' | 'noteBody' | 'appBarTitle' | 'helperText', TextStyle>;

export { fontFamily };

export type TypographyVariant = keyof typeof typography;

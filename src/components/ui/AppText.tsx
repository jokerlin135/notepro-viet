import type { ReactNode } from 'react';
import { StyleSheet, Text, type StyleProp, type TextProps, type TextStyle } from 'react-native';

import { colors } from '../../constants/colors';
import { typography, type TypographyVariant } from '../../constants/typography';

type AppTextProps = TextProps & {
  children: ReactNode;
  color?: string;
  style?: StyleProp<TextStyle>;
  variant?: TypographyVariant;
};

export function AppText({
  color = colors.textPrimary,
  style,
  variant = 'noteBody',
  ...props
}: AppTextProps) {
  return (
    <Text
      allowFontScaling={true}
      style={[styles.base, typography[variant], { color }, style]}
      {...props}
    />
  );
}

const styles = StyleSheet.create({
  base: {
    includeFontPadding: false,
  },
});

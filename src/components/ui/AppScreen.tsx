import type { PropsWithChildren } from 'react';
import { StyleSheet, type StyleProp, type ViewStyle } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { colors } from '../../constants/colors';
import { spacing } from '../../constants/spacing';

type AppScreenProps = PropsWithChildren<{
  style?: StyleProp<ViewStyle>;
}>;

export function AppScreen({ children, style }: AppScreenProps) {
  return <SafeAreaView style={[styles.screen, style]}>{children}</SafeAreaView>;
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.surfaceDim,
    paddingHorizontal: spacing.xxl,
    paddingVertical: spacing.xxl,
  },
});

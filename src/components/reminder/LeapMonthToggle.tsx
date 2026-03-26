import { Pressable, StyleSheet, View } from 'react-native';

import { colors, spacing } from '../../constants';
import { AppText } from '../ui/AppText';

type LeapMonthToggleProps = {
  checked: boolean;
  monthLabel: string;
  onToggle: () => void;
};

export function LeapMonthToggle({ checked, monthLabel, onToggle }: LeapMonthToggleProps) {
  return (
    <Pressable onPress={onToggle} style={styles.container} testID="leap-month-toggle">
      <View style={[styles.checkbox, checked ? styles.checkboxChecked : undefined]}>
        {checked ? (
          <AppText color={colors.surface} variant="helperText">
            ✓
          </AppText>
        ) : null}
      </View>
      <View style={styles.copy}>
        <AppText variant="noteTitle">Là tháng nhuận</AppText>
        <AppText color={colors.textSecondary} variant="helperText">
          Năm nay có {monthLabel} nhuận
        </AppText>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    borderRadius: 18,
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.16)',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.surface,
  },
  checkboxChecked: {
    backgroundColor: colors.brandOrange,
    borderColor: colors.brandOrange,
  },
  copy: {
    flex: 1,
    gap: spacing.xs,
  },
});

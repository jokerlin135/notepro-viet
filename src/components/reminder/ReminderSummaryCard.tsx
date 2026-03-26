import { StyleSheet, View } from 'react-native';

import { colors, spacing } from '../../constants';
import type { LunarReminder } from '../../types/note';
import {
  formatLunarReminderLabel,
  getLunarPickerState,
} from '../../services/lunar/lunarPicker';
import { AppText } from '../ui/AppText';

type ReminderSummaryCardProps = {
  reminder: LunarReminder;
  solarYear?: number;
};

export function ReminderSummaryCard({
  reminder,
  solarYear = new Date().getFullYear(),
}: ReminderSummaryCardProps) {
  const selection = {
    isLeapMonth: reminder.isLeapMonth,
    lunarDay: reminder.lunarDay,
    lunarMonth: reminder.lunarMonth,
  };
  const pickerState = getLunarPickerState(selection, solarYear);

  return (
    <View style={styles.card} testID="reminder-summary-card">
      <AppText color={colors.textSecondary} variant="helperText">
        Ngày giỗ
      </AppText>
      <AppText testID="reminder-summary-label" variant="noteTitle">
        {formatLunarReminderLabel(pickerState.selection)}
      </AppText>
      <AppText color={colors.brandRedDark} testID="reminder-summary-preview" variant="helperText">
        {pickerState.previewText}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 18,
    backgroundColor: colors.surface,
    padding: spacing.lg,
    gap: spacing.xs,
  },
});

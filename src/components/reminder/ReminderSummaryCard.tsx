import { StyleSheet, View } from 'react-native';

import { colors, spacing } from '../../constants';
import type { LunarReminder } from '../../types/note';
import {
  formatLunarReminderLabel,
  getLunarPickerState,
} from '../../services/lunar/lunarPicker';
import { isPrepReminderSuppressed } from '../../services/notifications/notificationScheduler';
import { AppText } from '../ui/AppText';

type ReminderSummaryCardProps = {
  prepDaysBefore?: number | null;
  reminder: LunarReminder;
  solarYear?: number;
};

export function ReminderSummaryCard({
  prepDaysBefore,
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
      <AppText testID="reminder-summary-main" variant="helperText">
        Nhắc chính: trước {reminder.daysBeforeAlert} ngày lúc 07:00
      </AppText>
      <AppText
        color={
          isPrepReminderSuppressed(reminder.daysBeforeAlert, prepDaysBefore)
            ? colors.warning
            : colors.textSecondary
        }
        testID="reminder-summary-prep"
        variant="helperText"
      >
        {prepDaysBefore == null
          ? 'Nhắc chuẩn bị: Tắt'
          : isPrepReminderSuppressed(reminder.daysBeforeAlert, prepDaysBefore)
            ? `Nhắc chuẩn bị: trước ${prepDaysBefore} ngày (không gửi)`
            : `Nhắc chuẩn bị: trước ${prepDaysBefore} ngày`}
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

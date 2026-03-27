import { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';

import { colors, spacing } from '../../constants';
import type { LunarSelection } from '../../services/lunar/lunarCalendar';
import {
  createInitialReminderSelection,
  formatLunarMonthLabel,
  getLunarDayOptions,
  getLunarMonthOptions,
  getLunarPickerState,
  normalizeLunarSelection,
} from '../../services/lunar/lunarPicker';
import { isPrepReminderSuppressed } from '../../services/notifications/notificationScheduler';
import { AppScreen } from '../ui/AppScreen';
import { AppText } from '../ui/AppText';
import { LeapMonthToggle } from './LeapMonthToggle';
import { LunarWheelPicker } from './LunarWheelPicker';
import {
  ReminderTimingSelector,
  type ReminderTimingSelectorOption,
} from './ReminderTimingSelector';

export type ReminderScreenValue = {
  daysBeforeAlert: 1 | 3 | 7;
  prepDaysBefore: number | null;
  selection: LunarSelection;
};

type ReminderDateScreenProps = {
  initialDaysBeforeAlert?: 1 | 3 | 7;
  initialPrepDaysBefore?: number | null;
  initialSelection?: LunarSelection;
  noteTitle?: string;
  onBack: () => void;
  onConfirm: (value: ReminderScreenValue) => void;
  solarYear?: number;
};

const MAIN_REMINDER_OPTIONS: ReminderTimingSelectorOption<1 | 3 | 7>[] = [
  { label: '1', value: 1 },
  { label: '3', value: 3 },
  { label: '7', value: 7 },
];

const PREP_REMINDER_OPTIONS: ReminderTimingSelectorOption<number | null>[] = [
  { label: '1', value: 1 },
  { label: '2', value: 2 },
  { label: '3', value: 3 },
  { label: '5', value: 5 },
  { label: '7', value: 7 },
  { label: 'Tắt', value: null },
];

export function ReminderDateScreen({
  initialDaysBeforeAlert = 3,
  initialPrepDaysBefore = 3,
  initialSelection,
  noteTitle,
  onBack,
  onConfirm,
  solarYear,
}: ReminderDateScreenProps) {
  const currentSolarYear = solarYear ?? new Date().getFullYear();
  const [selection, setSelection] = useState<LunarSelection>(() =>
    initialSelection == null
      ? createInitialReminderSelection(undefined, new Date(currentSolarYear, 0, 1))
      : normalizeLunarSelection(initialSelection, currentSolarYear)
  );
  const [daysBeforeAlert, setDaysBeforeAlert] = useState<1 | 3 | 7>(initialDaysBeforeAlert);
  const [prepDaysBefore, setPrepDaysBefore] = useState<number | null>(initialPrepDaysBefore);

  const pickerState = useMemo(
    () => getLunarPickerState(selection, currentSolarYear),
    [currentSolarYear, selection]
  );
  const dayOptions = useMemo(
    () => getLunarDayOptions(pickerState.maxDay),
    [pickerState.maxDay]
  );
  const monthOptions = useMemo(
    () => getLunarMonthOptions(),
    []
  );
  const prepReminderSuppressed = isPrepReminderSuppressed(daysBeforeAlert, prepDaysBefore);

  const updateSelection = (nextSelection: LunarSelection) => {
    setSelection(normalizeLunarSelection(nextSelection, currentSolarYear));
  };

  return (
    <AppScreen style={styles.screen}>
      <View style={styles.header}>
        <Pressable onPress={onBack} style={styles.headerButton} testID="reminder-back-button">
          <AppText color={colors.brandOrange} variant="noteTitle">
            Quay lại
          </AppText>
        </Pressable>
        <AppText style={styles.headerTitle} variant="appBarTitle">
          Ngày giỗ
        </AppText>
        <View style={styles.headerSpacer} />
      </View>

      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        style={styles.contentScroll}
        testID="reminder-content-scroll"
      >
        <View style={styles.intro}>
          <AppText variant="noteTitle">Chọn ngày âm lịch</AppText>
          <AppText color={colors.textSecondary} variant="noteBody">
            Nhắc mỗi năm vào ngày này theo âm lịch.
          </AppText>
          {noteTitle?.trim() ? (
            <AppText color={colors.textSecondary} variant="helperText">
              Ghi chú: {noteTitle}
            </AppText>
          ) : null}
        </View>

        <LunarWheelPicker
          dayOptions={dayOptions}
          monthOptions={monthOptions}
          onSelectDay={(lunarDay) =>
            updateSelection({
              ...pickerState.selection,
              lunarDay,
            })
          }
          onSelectMonth={(lunarMonth) =>
            updateSelection({
              ...pickerState.selection,
              lunarMonth,
            })
          }
          selectedDay={pickerState.selection.lunarDay}
          selectedMonth={pickerState.selection.lunarMonth}
        />

        {pickerState.showLeapMonthToggle ? (
          <LeapMonthToggle
            checked={pickerState.selection.isLeapMonth}
            monthLabel={formatLunarMonthLabel(pickerState.selection.lunarMonth)}
            onToggle={() =>
              updateSelection({
                ...pickerState.selection,
                isLeapMonth: !pickerState.selection.isLeapMonth,
              })
            }
          />
        ) : null}

        <View style={styles.previewCard}>
          <AppText color={colors.textSecondary} variant="helperText">
            Dương lịch
          </AppText>
          <AppText style={styles.previewText} testID="reminder-preview" variant="noteTitle">
            {pickerState.previewText}
          </AppText>
        </View>

        <ReminderTimingSelector
          helperText="Nhắc chính luôn lặp lại theo năm. Giờ nhắc cố định lúc 07:00."
          onSelect={setDaysBeforeAlert}
          options={MAIN_REMINDER_OPTIONS}
          selectedValue={daysBeforeAlert}
          testIDPrefix="main-reminder"
          title="Nhắc trước"
        />

        <ReminderTimingSelector
          helperText={
            prepReminderSuppressed
              ? 'Nhắc chuẩn bị sẽ không gửi nếu trùng hoặc sau nhắc chính.'
              : 'Nhắc chuẩn bị gửi riêng để bạn có thời gian lo trước.'
          }
          onSelect={setPrepDaysBefore}
          options={PREP_REMINDER_OPTIONS}
          selectedValue={prepDaysBefore}
          testIDPrefix="prep-reminder"
          title="Nhắc chuẩn bị"
        />

        <View style={styles.timingSummaryCard}>
          <AppText color={colors.textSecondary} variant="helperText">
            Lịch nhắc
          </AppText>
          <AppText testID="main-reminder-summary" variant="noteTitle">
            Nhắc chính: trước {daysBeforeAlert} ngày
          </AppText>
          <AppText
            color={prepReminderSuppressed ? colors.warning : colors.textSecondary}
            testID="prep-reminder-summary"
            variant="helperText"
          >
            {prepDaysBefore == null
              ? 'Nhắc chuẩn bị: Tắt'
              : prepReminderSuppressed
                ? `Nhắc chuẩn bị: trước ${prepDaysBefore} ngày (không gửi)`
                : `Nhắc chuẩn bị: trước ${prepDaysBefore} ngày`}
          </AppText>
        </View>
      </ScrollView>

      <Pressable
        onPress={() =>
          onConfirm({
            daysBeforeAlert,
            prepDaysBefore,
            selection: pickerState.selection,
          })
        }
        style={styles.saveButton}
        testID="save-reminder-button"
      >
        <AppText color={colors.surface} variant="noteTitle">
          Lưu ngày giỗ
        </AppText>
      </Pressable>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  screen: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.lg,
  },
  contentScroll: {
    flex: 1,
  },
  header: {
    minHeight: 52,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.lg,
  },
  headerButton: {
    minWidth: 84,
    minHeight: 44,
    justifyContent: 'center',
  },
  headerTitle: {
    textAlign: 'center',
  },
  headerSpacer: {
    width: 84,
  },
  content: {
    gap: spacing.lg,
    paddingBottom: spacing.lg,
  },
  intro: {
    borderRadius: 20,
    backgroundColor: colors.surface,
    padding: spacing.lg,
    gap: spacing.xs,
  },
  previewCard: {
    borderRadius: 20,
    backgroundColor: colors.surfaceVariant,
    padding: spacing.lg,
    gap: spacing.xs,
  },
  timingSummaryCard: {
    borderRadius: 20,
    backgroundColor: colors.surfaceDim,
    padding: spacing.lg,
    gap: spacing.xs,
  },
  previewText: {
    color: colors.brandRedDark,
  },
  saveButton: {
    minHeight: 52,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.brandRed,
    marginTop: spacing.lg,
  },
});

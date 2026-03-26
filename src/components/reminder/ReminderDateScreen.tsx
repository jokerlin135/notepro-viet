import { useMemo, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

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
import { AppScreen } from '../ui/AppScreen';
import { AppText } from '../ui/AppText';
import { LeapMonthToggle } from './LeapMonthToggle';
import { LunarWheelPicker } from './LunarWheelPicker';

type ReminderDateScreenProps = {
  initialSelection?: LunarSelection;
  noteTitle?: string;
  onBack: () => void;
  onConfirm: (selection: LunarSelection) => void;
  solarYear?: number;
};

export function ReminderDateScreen({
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

      <View style={styles.content}>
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
      </View>

      <Pressable
        onPress={() => onConfirm(pickerState.selection)}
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
    justifyContent: 'space-between',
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
  previewText: {
    color: colors.brandRedDark,
  },
  saveButton: {
    minHeight: 52,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.brandRed,
    marginTop: spacing.xxl,
  },
});

import type { LunarReminder } from '../../types/note';
import {
  convertLunarToSolar,
  formatSolarDate,
  getCurrentLunarDate,
  getCurrentSolarYear,
  hasLeapMonthForYear,
  resolveLunarSelectionForYear,
  type LunarSelection,
} from './lunarCalendar';

export type PickerOption = {
  label: string;
  value: number;
};

export const LUNAR_MONTH_LABELS = [
  'Giêng',
  'Hai',
  'Ba',
  'Tư',
  'Năm',
  'Sáu',
  'Bảy',
  'Tám',
  'Chín',
  'Mười',
  'Mười Một',
  'Chạp',
] as const;

export function getLunarMonthLabel(lunarMonth: number): string {
  return LUNAR_MONTH_LABELS[lunarMonth - 1] ?? `Tháng ${lunarMonth}`;
}

export function formatLunarMonthLabel(lunarMonth: number): string {
  return `Tháng ${getLunarMonthLabel(lunarMonth)}`;
}

export function formatLunarReminderLabel(selection: LunarSelection): string {
  return `Ngày ${selection.lunarDay} tháng ${getLunarMonthLabel(selection.lunarMonth)}${
    selection.isLeapMonth ? ' nhuận' : ''
  }`;
}

export function getLunarMonthOptions(): PickerOption[] {
  return LUNAR_MONTH_LABELS.map((label, index) => ({
    label,
    value: index + 1,
  }));
}

export function getLunarDayOptions(maxDay: number): PickerOption[] {
  return Array.from({ length: maxDay }, (_unusedValue, index) => ({
    label: `${index + 1}`,
    value: index + 1,
  }));
}

export function normalizeLunarSelection(
  selection: LunarSelection,
  lunarYear: number = getCurrentSolarYear()
): LunarSelection {
  const resolved = resolveLunarSelectionForYear(selection, lunarYear);

  return {
    isLeapMonth: resolved.isLeapMonth,
    lunarDay: resolved.lunarDay,
    lunarMonth: resolved.lunarMonth,
  };
}

export function getLunarPickerState(
  selection: LunarSelection,
  lunarYear: number = getCurrentSolarYear()
) {
  const resolved = resolveLunarSelectionForYear(selection, lunarYear);
  const conversion = convertLunarToSolar(selection, lunarYear);

  return {
    maxDay: resolved.maxDay,
    previewText: `Năm nay: ${formatSolarDate(conversion.solarDate)}`,
    selection: {
      isLeapMonth: resolved.isLeapMonth,
      lunarDay: resolved.lunarDay,
      lunarMonth: resolved.lunarMonth,
    },
    showLeapMonthToggle: hasLeapMonthForYear(selection.lunarMonth, lunarYear),
  };
}

export function createInitialReminderSelection(
  reminder?: Pick<LunarReminder, 'isLeapMonth' | 'lunarDay' | 'lunarMonth'>,
  now: Date = new Date()
): LunarSelection {
  const currentSolarYear = getCurrentSolarYear(now);

  if (reminder != null) {
    return normalizeLunarSelection(
      {
        isLeapMonth: reminder.isLeapMonth,
        lunarDay: reminder.lunarDay,
        lunarMonth: reminder.lunarMonth,
      },
      currentSolarYear
    );
  }

  const today = getCurrentLunarDate(now);

  return normalizeLunarSelection(
    {
      isLeapMonth: today.isLeapMonth,
      lunarDay: today.lunarDay,
      lunarMonth: today.lunarMonth,
    },
    currentSolarYear
  );
}

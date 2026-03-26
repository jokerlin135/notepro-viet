import type { Note, LunarReminder } from '../../types/note';
import {
  convertLunarToSolar,
  getCurrentLunarDate,
  type SolarDate,
} from '../lunar/lunarCalendar';

const DAY_IN_MS = 24 * 60 * 60 * 1000;

export type HomeFeedItem = {
  note: Note;
  countdownLabel: string | null;
  daysUntilNext: number | null;
  isReminder: boolean;
  nextOccurrence: SolarDate | null;
};

export type HomeFeedHeader =
  | {
      kind: 'upcoming';
      text: string;
      todayLunarLabel: string;
      noteTitle: string;
      daysUntilNext: number;
    }
  | {
      kind: 'empty';
      text: 'Không có ngày giỗ sắp tới';
      todayLunarLabel: string;
    };

export type HomeFeedProjection = {
  header: HomeFeedHeader;
  items: HomeFeedItem[];
};

function getStartOfDay(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

function getDisplayNoteTitle(note: Pick<Note, 'title'>): string {
  const trimmedTitle = note.title.trim();

  return trimmedTitle.length > 0 ? trimmedTitle : 'Chưa có tiêu đề';
}

export function formatTodayLunarLabel(now: Date = new Date()): string {
  const lunarDate = getCurrentLunarDate(now);

  return `${lunarDate.lunarDay} tháng ${lunarDate.lunarMonth} Âm`;
}

export function getNextReminderOccurrence(
  reminder: Pick<LunarReminder, 'alertHour' | 'isLeapMonth' | 'lunarDay' | 'lunarMonth'>,
  now: Date = new Date()
): SolarDate {
  const today = getStartOfDay(now);
  const currentYear = now.getFullYear();

  for (const year of [currentYear, currentYear + 1]) {
    const { solarDate } = convertLunarToSolar(
      {
        isLeapMonth: reminder.isLeapMonth,
        lunarDay: reminder.lunarDay,
        lunarMonth: reminder.lunarMonth,
      },
      year
    );
    const occurrenceDate = new Date(year, solarDate.month - 1, solarDate.day);

    if (occurrenceDate.getTime() >= today.getTime()) {
      return solarDate;
    }
  }

  const { solarDate } = convertLunarToSolar(
    {
      isLeapMonth: reminder.isLeapMonth,
      lunarDay: reminder.lunarDay,
      lunarMonth: reminder.lunarMonth,
    },
    currentYear + 1
  );

  return solarDate;
}

export function getDaysUntilOccurrence(occurrence: SolarDate, now: Date = new Date()): number {
  const today = getStartOfDay(now);
  const target = new Date(occurrence.year, occurrence.month - 1, occurrence.day);

  return Math.round((target.getTime() - today.getTime()) / DAY_IN_MS);
}

export function formatCountdownLabel(daysUntilNext: number): string {
  return `${daysUntilNext} ngày nữa`;
}

export function buildHomeFeedProjection(
  notes: readonly Note[],
  now: Date = new Date()
): HomeFeedProjection {
  const reminderItems = notes
    .filter((note): note is Note & { reminder: LunarReminder } => note.reminder != null)
    .map<HomeFeedItem>((note) => {
      const nextOccurrence = getNextReminderOccurrence(note.reminder, now);
      const daysUntilNext = getDaysUntilOccurrence(nextOccurrence, now);

      return {
        note,
        countdownLabel: formatCountdownLabel(daysUntilNext),
        daysUntilNext,
        isReminder: true,
        nextOccurrence,
      };
    })
    .sort((left, right) => {
      if (left.daysUntilNext !== right.daysUntilNext) {
        return (left.daysUntilNext ?? Number.MAX_SAFE_INTEGER) - (right.daysUntilNext ?? Number.MAX_SAFE_INTEGER);
      }

      return right.note.updatedAt - left.note.updatedAt;
    });

  const plainItems = notes
    .filter((note) => note.reminder == null)
    .sort((left, right) => right.updatedAt - left.updatedAt)
    .map<HomeFeedItem>((note) => ({
      note,
      countdownLabel: null,
      daysUntilNext: null,
      isReminder: false,
      nextOccurrence: null,
    }));

  const todayLunarLabel = formatTodayLunarLabel(now);
  const nearestReminder = reminderItems[0];

  const header: HomeFeedHeader =
    nearestReminder == null
      ? {
          kind: 'empty',
          text: 'Không có ngày giỗ sắp tới',
          todayLunarLabel,
        }
      : {
          kind: 'upcoming',
          text: `Hôm nay: ${todayLunarLabel} · ${getDisplayNoteTitle(nearestReminder.note)} còn ${nearestReminder.daysUntilNext} ngày`,
          todayLunarLabel,
          noteTitle: getDisplayNoteTitle(nearestReminder.note),
          daysUntilNext: nearestReminder.daysUntilNext ?? 0,
        };

  return {
    header,
    items: [...reminderItems, ...plainItems],
  };
}

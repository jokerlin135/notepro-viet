import { convertLunarToSolar } from '../lunar/lunarCalendar';
import type { Note, LunarReminder } from '../../types/note';

export const REMINDER_NOTIFICATION_CHANNEL_ID = 'reminders';
export const RESCHEDULE_DEBOUNCE_MS = 60 * 60 * 1000;
export const MAIN_REMINDER_NOTIFICATION_PREFIX = 'reminder_';
export const PREP_REMINDER_NOTIFICATION_PREFIX = 'prep_';

export type ReminderNotificationKind = 'main' | 'prep';

export interface ScheduledReminderNotification {
  body: string;
  daysBefore: number;
  fireDate: Date;
  id: string;
  kind: ReminderNotificationKind;
  noteId: string;
  title: string;
  data: {
    kind: ReminderNotificationKind;
    noteId: string;
    pathname: '/note/[id]';
  };
}

type SchedulableNote = Pick<Note, 'id' | 'prepDaysBefore' | 'reminder' | 'title'>;

function subtractDays(date: Date, days: number): Date {
  const nextDate = new Date(date);
  nextDate.setDate(nextDate.getDate() - days);

  return nextDate;
}

function createNotificationCopy(
  noteTitle: string,
  kind: ReminderNotificationKind,
  daysBefore: number
): Pick<ScheduledReminderNotification, 'body' | 'title'> {
  const trimmedTitle = noteTitle.trim();
  const noteLabel = trimmedTitle.length > 0 ? `"${trimmedTitle}"` : 'ghi chú này';

  if (kind === 'prep') {
    return {
      title: 'Nhắc chuẩn bị',
      body: `Chuẩn bị cho ${noteLabel} trước ${daysBefore} ngày.`,
    };
  }

  return {
    title: 'Nhắc ngày giỗ',
    body: `${noteLabel} còn ${daysBefore} ngày nữa.`,
  };
}

function createOccurrenceDate(reminder: LunarReminder, solarYear: number): Date {
  const { solarDate } = convertLunarToSolar(
    {
      isLeapMonth: reminder.isLeapMonth,
      lunarDay: reminder.lunarDay,
      lunarMonth: reminder.lunarMonth,
    },
    solarYear
  );

  return new Date(solarYear, solarDate.month - 1, solarDate.day, reminder.alertHour, 0, 0, 0);
}

export function getMainReminderNotificationId(noteId: string): string {
  return `${MAIN_REMINDER_NOTIFICATION_PREFIX}${noteId}`;
}

export function getPrepReminderNotificationId(noteId: string): string {
  return `${PREP_REMINDER_NOTIFICATION_PREFIX}${noteId}`;
}

export function getManagedNotificationIdsForNote(noteId: string): string[] {
  return [getMainReminderNotificationId(noteId), getPrepReminderNotificationId(noteId)];
}

export function isManagedReminderNotificationId(identifier: string): boolean {
  return (
    identifier.startsWith(MAIN_REMINDER_NOTIFICATION_PREFIX) ||
    identifier.startsWith(PREP_REMINDER_NOTIFICATION_PREFIX)
  );
}

export function isPrepReminderSuppressed(
  daysBeforeAlert: LunarReminder['daysBeforeAlert'],
  prepDaysBefore: number | null | undefined
): boolean {
  return prepDaysBefore == null || prepDaysBefore >= daysBeforeAlert;
}

export function formatReminderLeadLabel(days: number): string {
  return `Trước ${days} ngày`;
}

export function buildReminderNotificationPlan(
  note: SchedulableNote,
  now: Date = new Date()
): ScheduledReminderNotification[] {
  if (note.reminder == null) {
    return [];
  }

  const occurrenceDate = createOccurrenceDate(note.reminder, now.getFullYear());
  const notifications: ScheduledReminderNotification[] = [];
  const mainFireDate = subtractDays(occurrenceDate, note.reminder.daysBeforeAlert);

  if (mainFireDate.getTime() > now.getTime()) {
    const copy = createNotificationCopy(note.title, 'main', note.reminder.daysBeforeAlert);
    notifications.push({
      ...copy,
      data: {
        kind: 'main',
        noteId: note.id,
        pathname: '/note/[id]',
      },
      daysBefore: note.reminder.daysBeforeAlert,
      fireDate: mainFireDate,
      id: getMainReminderNotificationId(note.id),
      kind: 'main',
      noteId: note.id,
    });
  }

  if (!isPrepReminderSuppressed(note.reminder.daysBeforeAlert, note.prepDaysBefore)) {
    const prepDaysBefore = note.prepDaysBefore as number;
    const prepFireDate = subtractDays(occurrenceDate, prepDaysBefore);

    if (prepFireDate.getTime() > now.getTime()) {
      const copy = createNotificationCopy(note.title, 'prep', prepDaysBefore);
      notifications.push({
        ...copy,
        data: {
          kind: 'prep',
          noteId: note.id,
          pathname: '/note/[id]',
        },
        daysBefore: prepDaysBefore,
        fireDate: prepFireDate,
        id: getPrepReminderNotificationId(note.id),
        kind: 'prep',
        noteId: note.id,
      });
    }
  }

  return notifications.sort((left, right) => left.fireDate.getTime() - right.fireDate.getTime());
}

export function buildReminderNotificationPlans(
  notes: readonly SchedulableNote[],
  now: Date = new Date()
): ScheduledReminderNotification[] {
  return notes
    .flatMap((note) => buildReminderNotificationPlan(note, now))
    .sort((left, right) => left.fireDate.getTime() - right.fireDate.getTime());
}

export function shouldRunReschedule(
  lastRescheduleTime: number | null,
  nowTime: number
): boolean {
  return lastRescheduleTime == null || nowTime - lastRescheduleTime >= RESCHEDULE_DEBOUNCE_MS;
}

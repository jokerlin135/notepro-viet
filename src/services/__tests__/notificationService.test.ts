import * as Notifications from 'expo-notifications';

import { storage } from '../storage/mmkv';
import {
  buildReminderNotificationPlan,
  getMainReminderNotificationId,
  getPrepReminderNotificationId,
} from '../notifications/notificationScheduler';
import {
  rescheduleAllReminderNotifications,
  syncReminderNotificationsForNote,
} from '../notifications/notificationService';
import { updateNotificationRuntimeSettings } from '../settingsStorage';
import { createEmptyDraftNote } from '../../types/note';

describe('notificationService', () => {
  beforeEach(() => {
    storage.clearAll();
    jest.clearAllMocks();
    jest.useFakeTimers();
    jest.setSystemTime(new Date('2026-03-01T00:00:00.000Z'));

    (Notifications.getAllScheduledNotificationsAsync as jest.Mock).mockResolvedValue([]);
  });

  afterEach(() => {
    jest.useRealTimers();
    storage.clearAll();
  });

  it('schedules deterministic main and prep notification identifiers', async () => {
    const note = {
      ...createEmptyDraftNote('note-1', 1),
      title: 'Giỗ ông nội',
      body: 'Chuẩn bị hương hoa',
      reminder: {
        alertHour: 7,
        daysBeforeAlert: 7 as const,
        isLeapMonth: false,
        lunarDay: 29,
        lunarMonth: 2,
        repeat: 'yearly' as const,
      },
      prepDaysBefore: 3,
    };

    const descriptors = await syncReminderNotificationsForNote(note, new Date('2026-03-01T00:00:00.000Z'));

    expect(descriptors.map((descriptor) => descriptor.id)).toEqual([
      getMainReminderNotificationId(note.id),
      getPrepReminderNotificationId(note.id),
    ]);
    expect(Notifications.scheduleNotificationAsync).toHaveBeenCalledTimes(2);
    expect(Notifications.scheduleNotificationAsync).toHaveBeenNthCalledWith(
      1,
      expect.objectContaining({
        identifier: getMainReminderNotificationId(note.id),
      })
    );
    expect(Notifications.scheduleNotificationAsync).toHaveBeenNthCalledWith(
      2,
      expect.objectContaining({
        identifier: getPrepReminderNotificationId(note.id),
      })
    );
  });

  it('suppresses prep reminders when prepDaysBefore is not earlier than the main reminder', () => {
    const note = {
      ...createEmptyDraftNote('note-2', 1),
      title: 'Giỗ bà',
      reminder: {
        alertHour: 7,
        daysBeforeAlert: 3 as const,
        isLeapMonth: false,
        lunarDay: 29,
        lunarMonth: 2,
        repeat: 'yearly' as const,
      },
      prepDaysBefore: 3,
    };

    expect(buildReminderNotificationPlan(note, new Date('2026-03-01T00:00:00.000Z'))).toEqual([
      expect.objectContaining({
        id: getMainReminderNotificationId(note.id),
      }),
    ]);
  });

  it('keeps scheduling current-year only and skips dates that already passed', () => {
    const note = {
      ...createEmptyDraftNote('note-3', 1),
      title: 'Giỗ má',
      reminder: {
        alertHour: 7,
        daysBeforeAlert: 1 as const,
        isLeapMonth: false,
        lunarDay: 1,
        lunarMonth: 1,
        repeat: 'yearly' as const,
      },
      prepDaysBefore: null,
    };

    expect(buildReminderNotificationPlan(note, new Date('2026-12-31T00:00:00.000Z'))).toEqual([]);
  });

  it('debounces app-foreground re-scheduling with persisted metadata', async () => {
    updateNotificationRuntimeSettings({
      lastRescheduleTime: new Date('2026-03-01T00:15:00.000Z').getTime(),
    });

    const result = await rescheduleAllReminderNotifications([], {
      now: new Date('2026-03-01T00:45:00.000Z'),
    });

    expect(result).toEqual({
      lastRescheduleTime: new Date('2026-03-01T00:15:00.000Z').getTime(),
      scheduled: 0,
      skipped: true,
    });
    expect(Notifications.getAllScheduledNotificationsAsync).not.toHaveBeenCalled();
    expect(Notifications.scheduleNotificationAsync).not.toHaveBeenCalled();
  });
});

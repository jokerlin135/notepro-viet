import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';

import type { Note } from '../../types/note';
import {
  loadNotificationRuntimeSettings,
  updateNotificationRuntimeSettings,
} from '../settingsStorage';
import {
  buildReminderNotificationPlan,
  buildReminderNotificationPlans,
  getManagedNotificationIdsForNote,
  isManagedReminderNotificationId,
  REMINDER_NOTIFICATION_CHANNEL_ID,
  shouldRunReschedule,
  type ScheduledReminderNotification,
} from './notificationScheduler';

let isNotificationHandlerConfigured = false;

async function scheduleDescriptorAsync(descriptor: ScheduledReminderNotification): Promise<string> {
  return Notifications.scheduleNotificationAsync({
    identifier: descriptor.id,
    content: {
      body: descriptor.body,
      data: descriptor.data,
      // Android uses the configured channel for sound behavior; iOS still needs explicit sound.
      sound: Platform.OS === 'ios' ? 'default' : undefined,
      title: descriptor.title,
    },
    trigger: {
      channelId: Platform.OS === 'android' ? REMINDER_NOTIFICATION_CHANNEL_ID : undefined,
      date: descriptor.fireDate,
      type: Notifications.SchedulableTriggerInputTypes.DATE,
    },
  });
}

async function cancelNotificationByIdAsync(identifier: string): Promise<void> {
  try {
    await Notifications.cancelScheduledNotificationAsync(identifier);
  } catch {
    // Ignore stale identifiers so re-schedule remains idempotent.
  }
}

export function configureReminderNotificationHandler(): void {
  if (isNotificationHandlerConfigured) {
    return;
  }

  Notifications.setNotificationHandler({
    handleNotification: async () => ({
      priority: Notifications.AndroidNotificationPriority.HIGH,
      shouldPlaySound: true,
      shouldSetBadge: false,
      shouldShowBanner: true,
      shouldShowList: true,
    }),
  });
  isNotificationHandlerConfigured = true;
}

export async function ensureReminderNotificationChannelAsync(): Promise<void> {
  if (Platform.OS !== 'android') {
    return;
  }

  await Notifications.setNotificationChannelAsync(REMINDER_NOTIFICATION_CHANNEL_ID, {
    importance: Notifications.AndroidImportance.HIGH,
    name: 'Nhắc ngày giỗ',
    showBadge: true,
    vibrationPattern: [0, 250, 250, 250],
  });
}

export async function cancelReminderNotificationsForNote(noteId: string): Promise<void> {
  const notificationIds = getManagedNotificationIdsForNote(noteId);
  await Promise.all(notificationIds.map((identifier) => cancelNotificationByIdAsync(identifier)));
}

export async function cancelManagedReminderNotificationsAsync(): Promise<void> {
  const scheduledNotifications = await Notifications.getAllScheduledNotificationsAsync();
  const managedIds = scheduledNotifications
    .map((request) => request.identifier)
    .filter((identifier) => isManagedReminderNotificationId(identifier));

  await Promise.all(managedIds.map((identifier) => cancelNotificationByIdAsync(identifier)));
}

export async function syncReminderNotificationsForNote(
  note: Pick<Note, 'id' | 'prepDaysBefore' | 'reminder' | 'title'>,
  now: Date = new Date()
): Promise<ScheduledReminderNotification[]> {
  await ensureReminderNotificationChannelAsync();
  await cancelReminderNotificationsForNote(note.id);

  const descriptors = buildReminderNotificationPlan(note, now);

  for (const descriptor of descriptors) {
    await scheduleDescriptorAsync(descriptor);
  }

  return descriptors;
}

export async function rescheduleAllReminderNotifications(
  notes: readonly Pick<Note, 'id' | 'prepDaysBefore' | 'reminder' | 'title'>[],
  options: {
    force?: boolean;
    now?: Date;
  } = {}
): Promise<{
  lastRescheduleTime: number | null;
  scheduled: number;
  skipped: boolean;
}> {
  const now = options.now ?? new Date();
  const runtimeSettings = loadNotificationRuntimeSettings();

  if (!options.force && !shouldRunReschedule(runtimeSettings.lastRescheduleTime, now.getTime())) {
    return {
      lastRescheduleTime: runtimeSettings.lastRescheduleTime,
      scheduled: 0,
      skipped: true,
    };
  }

  await ensureReminderNotificationChannelAsync();
  await cancelManagedReminderNotificationsAsync();

  const descriptors = buildReminderNotificationPlans(notes, now);
  for (const descriptor of descriptors) {
    await scheduleDescriptorAsync(descriptor);
  }

  updateNotificationRuntimeSettings({
    lastRescheduleTime: now.getTime(),
  });

  return {
    lastRescheduleTime: now.getTime(),
    scheduled: descriptors.length,
    skipped: false,
  };
}

export function getNoteIdFromNotificationResponse(
  response: Notifications.NotificationResponse | null | undefined
): string | null {
  const noteId = response?.notification.request.content.data?.noteId;

  return typeof noteId === 'string' ? noteId : null;
}

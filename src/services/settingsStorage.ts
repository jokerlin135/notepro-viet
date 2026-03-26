import { storage } from './storage/mmkv';

export const NOTIFICATION_RUNTIME_STORAGE_KEY = 'notification-runtime';

export interface NotificationRuntimeSettings {
  batteryOptimizationPromptShown: boolean;
  exactAlarmPromptShown: boolean;
  lastRescheduleTime: number | null;
}

export const DEFAULT_NOTIFICATION_RUNTIME_SETTINGS: NotificationRuntimeSettings = {
  batteryOptimizationPromptShown: false,
  exactAlarmPromptShown: false,
  lastRescheduleTime: null,
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function parseJSON(raw: string | undefined): unknown {
  if (raw == null) {
    return undefined;
  }

  try {
    return JSON.parse(raw);
  } catch {
    return undefined;
  }
}

export function loadNotificationRuntimeSettings(): NotificationRuntimeSettings {
  const parsed = parseJSON(storage.getString(NOTIFICATION_RUNTIME_STORAGE_KEY));

  if (!isRecord(parsed)) {
    return DEFAULT_NOTIFICATION_RUNTIME_SETTINGS;
  }

  return {
    batteryOptimizationPromptShown:
      typeof parsed.batteryOptimizationPromptShown === 'boolean'
        ? parsed.batteryOptimizationPromptShown
        : DEFAULT_NOTIFICATION_RUNTIME_SETTINGS.batteryOptimizationPromptShown,
    exactAlarmPromptShown:
      typeof parsed.exactAlarmPromptShown === 'boolean'
        ? parsed.exactAlarmPromptShown
        : DEFAULT_NOTIFICATION_RUNTIME_SETTINGS.exactAlarmPromptShown,
    lastRescheduleTime:
      typeof parsed.lastRescheduleTime === 'number' || parsed.lastRescheduleTime === null
        ? parsed.lastRescheduleTime
        : DEFAULT_NOTIFICATION_RUNTIME_SETTINGS.lastRescheduleTime,
  };
}

export function saveNotificationRuntimeSettings(
  settings: NotificationRuntimeSettings
): NotificationRuntimeSettings {
  storage.set(NOTIFICATION_RUNTIME_STORAGE_KEY, JSON.stringify(settings));

  return settings;
}

export function updateNotificationRuntimeSettings(
  patch: Partial<NotificationRuntimeSettings>
): NotificationRuntimeSettings {
  return saveNotificationRuntimeSettings({
    ...loadNotificationRuntimeSettings(),
    ...patch,
  });
}

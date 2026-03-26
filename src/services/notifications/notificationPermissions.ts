import * as Notifications from 'expo-notifications';
import { Linking, Platform } from 'react-native';

export async function getNotificationPermissionStateAsync(): Promise<{
  canAskAgain: boolean;
  granted: boolean;
}> {
  const status = await Notifications.getPermissionsAsync();

  return {
    canAskAgain: status.canAskAgain,
    granted: status.granted,
  };
}

export async function requestNotificationPermissionAfterReminderSaveAsync(): Promise<{
  canAskAgain: boolean;
  granted: boolean;
  requested: boolean;
}> {
  const currentStatus = await Notifications.getPermissionsAsync();

  if (currentStatus.granted) {
    return {
      canAskAgain: currentStatus.canAskAgain,
      granted: true,
      requested: false,
    };
  }

  const nextStatus = await Notifications.requestPermissionsAsync();

  return {
    canAskAgain: nextStatus.canAskAgain,
    granted: nextStatus.granted,
    requested: true,
  };
}

async function openAndroidIntentOrSettings(action: string): Promise<void> {
  if (Platform.OS === 'android') {
    try {
      await Linking.sendIntent(action);
      return;
    } catch {
      // Fall back to app settings when a device cannot handle the specific intent.
    }
  }

  await Linking.openSettings();
}

export async function openNotificationSettingsAsync(): Promise<void> {
  await openAndroidIntentOrSettings('android.settings.APP_NOTIFICATION_SETTINGS');
}

export async function openExactAlarmSettingsAsync(): Promise<void> {
  await openAndroidIntentOrSettings('android.settings.REQUEST_SCHEDULE_EXACT_ALARM');
}

export async function openBatteryOptimizationSettingsAsync(): Promise<void> {
  await openAndroidIntentOrSettings('android.settings.IGNORE_BATTERY_OPTIMIZATION_SETTINGS');
}

export function shouldPromptExactAlarm(): boolean {
  return Platform.OS === 'android' && Number(Platform.Version) >= 31;
}

export function shouldPromptBatteryOptimization(): boolean {
  return Platform.OS === 'android';
}

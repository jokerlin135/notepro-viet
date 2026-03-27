import { useFonts } from 'expo-font';
import * as Notifications from 'expo-notifications';
import { Stack, useRouter } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { AppState } from 'react-native';
import { useEffect } from 'react';

import { flushQueuedGoogleDriveBackupAsync } from '../src/services/backup/googleDriveBackupService';
import {
  configureReminderNotificationHandler,
  getNoteIdFromNotificationResponse,
  rescheduleAllReminderNotifications,
} from '../src/services/notifications/notificationService';
import { useNoteStore } from '../src/store/noteStore';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const router = useRouter();
  const [loaded, error] = useFonts({
    'NotoSans-Bold': require('../assets/fonts/NotoSans-Bold.ttf'),
    'NotoSans-Medium': require('../assets/fonts/NotoSans-Medium.ttf'),
    'NotoSans-Regular': require('../assets/fonts/NotoSans-Regular.ttf'),
    'NotoSans-SemiBold': require('../assets/fonts/NotoSans-SemiBold.ttf'),
  });

  useEffect(() => {
    if (loaded || error) {
      SplashScreen.hideAsync();
    }
  }, [error, loaded]);

  useEffect(() => {
    configureReminderNotificationHandler();

    const handleResponse = (response: Notifications.NotificationResponse) => {
      const noteId = getNoteIdFromNotificationResponse(response);

      if (noteId == null) {
        return;
      }

      router.push({
        pathname: '/note/[id]' as const,
        params: { id: noteId },
      });
      Notifications.clearLastNotificationResponse();
    };

    const lastResponse = Notifications.getLastNotificationResponse();
    if (lastResponse != null) {
      handleResponse(lastResponse);
    }

    let lastAppState = AppState.currentState;
    const appStateSubscription = AppState.addEventListener('change', (nextAppState) => {
      const shouldReschedule = lastAppState !== 'active' && nextAppState === 'active';
      lastAppState = nextAppState;

      if (shouldReschedule) {
        const notes = useNoteStore.getState().notes;

        void rescheduleAllReminderNotifications(notes);
        void flushQueuedGoogleDriveBackupAsync(notes);
      }
    });
    const responseSubscription = Notifications.addNotificationResponseReceivedListener(
      handleResponse
    );

    return () => {
      appStateSubscription.remove();
      responseSubscription.remove();
    };
  }, [router]);

  if (error) {
    throw error;
  }

  if (!loaded) {
    return null;
  }

  return (
    <>
      <StatusBar style="dark" />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: {
            backgroundColor: '#FFF8F2',
          },
        }}
      />
    </>
  );
}

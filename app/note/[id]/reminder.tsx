import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useMemo, useState } from 'react';

import { DEFAULT_NOTE_COLOR } from '../../../src/constants/noteColors';
import { BatteryOptimizationSheet } from '../../../src/components/reminder/BatteryOptimizationSheet';
import { ExactAlarmPrompt } from '../../../src/components/reminder/ExactAlarmPrompt';
import { ReminderDateScreen } from '../../../src/components/reminder/ReminderDateScreen';
import { applyReminderAutoColor } from '../../../src/services/noteColor';
import { createInitialReminderSelection } from '../../../src/services/lunar/lunarPicker';
import { loadSettings } from '../../../src/services/noteStorage';
import {
  openBatteryOptimizationSettingsAsync,
  openExactAlarmSettingsAsync,
  requestNotificationPermissionAfterReminderSaveAsync,
  shouldPromptBatteryOptimization,
  shouldPromptExactAlarm,
} from '../../../src/services/notifications/notificationPermissions';
import { syncReminderNotificationsForNote } from '../../../src/services/notifications/notificationService';
import {
  loadNotificationRuntimeSettings,
  updateNotificationRuntimeSettings,
} from '../../../src/services/settingsStorage';
import { useNoteStore } from '../../../src/store/noteStore';
import { useUiFeedbackStore } from '../../../src/store/uiFeedbackStore';

const DEFAULT_ALERT_HOUR = 7;

export default function ReminderDateRoute() {
  const { id } = useLocalSearchParams<{ id?: string | string[] }>();
  const router = useRouter();
  const noteId = Array.isArray(id) ? id[0] : id;
  const note = useNoteStore((state) =>
    noteId == null ? undefined : state.notes.find((entry) => entry.id === noteId)
  );
  const updateDraft = useNoteStore((state) => state.updateDraft);
  const publishReminderSavedFeedback = useUiFeedbackStore(
    (state) => state.publishReminderSavedFeedback
  );
  const [batterySheetVisible, setBatterySheetVisible] = useState(false);
  const [exactAlarmPromptVisible, setExactAlarmPromptVisible] = useState(false);
  const [pendingBatteryPrompt, setPendingBatteryPrompt] = useState(false);

  useEffect(() => {
    if (noteId == null || note == null) {
      router.replace('/' as const);
    }
  }, [note, noteId, router]);

  const initialSelection = useMemo(
    () => createInitialReminderSelection(note?.reminder),
    [note?.reminder]
  );

  if (noteId == null || note == null) {
    return null;
  }

  const finishSaveFlow = () => {
    router.back();
  };

  const dismissExactAlarmPrompt = () => {
    updateNotificationRuntimeSettings({
      exactAlarmPromptShown: true,
    });
    setExactAlarmPromptVisible(false);

    if (pendingBatteryPrompt) {
      setBatterySheetVisible(true);
      return;
    }

    finishSaveFlow();
  };

  const dismissBatterySheet = () => {
    updateNotificationRuntimeSettings({
      batteryOptimizationPromptShown: true,
    });
    setBatterySheetVisible(false);
    finishSaveFlow();
  };

  return (
    <>
      <ReminderDateScreen
        initialDaysBeforeAlert={note.reminder?.daysBeforeAlert ?? 3}
        initialPrepDaysBefore={note.prepDaysBefore ?? loadSettings().prepReminderDefaultDays}
        initialSelection={initialSelection}
        noteTitle={note.title}
        onBack={() => router.back()}
        onConfirm={async ({ daysBeforeAlert, prepDaysBefore, selection }) => {
          const isFirstReminderSave = note.reminder == null;
          const shouldApplyAutoColor =
            note.reminder == null && !note.autoColor && note.color === DEFAULT_NOTE_COLOR;
          const nextReminder = {
            alertHour: DEFAULT_ALERT_HOUR,
            daysBeforeAlert,
            isLeapMonth: selection.isLeapMonth,
            lunarDay: selection.lunarDay,
            lunarMonth: selection.lunarMonth,
            repeat: 'yearly' as const,
          };
          const patch = {
            ...(shouldApplyAutoColor ? applyReminderAutoColor() : {}),
            prepDaysBefore,
            reminder: nextReminder,
          };

          updateDraft(noteId, patch);
          publishReminderSavedFeedback({
            lunarDay: selection.lunarDay,
            lunarMonth: selection.lunarMonth,
            noteId,
          });

          try {
            await syncReminderNotificationsForNote(
              {
                ...note,
                ...patch,
                prepDaysBefore,
                reminder: nextReminder,
              },
              new Date()
            );
          } catch {
            // Keep reminder persistence independent from notification sync failures.
          }

          try {
            await requestNotificationPermissionAfterReminderSaveAsync();
          } catch {
            // Permission checks should never block saving the reminder.
          }

          const runtimeSettings = loadNotificationRuntimeSettings();
          const needsExactAlarmPrompt =
            isFirstReminderSave &&
            shouldPromptExactAlarm() &&
            !runtimeSettings.exactAlarmPromptShown;
          const needsBatteryPrompt =
            isFirstReminderSave &&
            shouldPromptBatteryOptimization() &&
            !runtimeSettings.batteryOptimizationPromptShown;

          if (needsExactAlarmPrompt) {
            setPendingBatteryPrompt(needsBatteryPrompt);
            setExactAlarmPromptVisible(true);
            return;
          }

          if (needsBatteryPrompt) {
            setBatterySheetVisible(true);
            return;
          }

          finishSaveFlow();
        }}
      />
      <ExactAlarmPrompt
        onClose={dismissExactAlarmPrompt}
        onOpenSettings={async () => {
          await openExactAlarmSettingsAsync();
          dismissExactAlarmPrompt();
        }}
        visible={exactAlarmPromptVisible}
      />
      <BatteryOptimizationSheet
        onClose={dismissBatterySheet}
        onOpenSettings={async () => {
          await openBatteryOptimizationSettingsAsync();
          dismissBatterySheet();
        }}
        visible={batterySheetVisible}
      />
    </>
  );
}

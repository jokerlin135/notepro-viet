import { useFocusEffect, useRouter } from 'expo-router';
import { useCallback, useState } from 'react';

import { SettingsScreen } from '../src/components/settings/SettingsScreen';
import type { RestoreConflictMetadata } from '../src/services/backup/backupService';
import { createBackupDocument, prepareRestore, type BackupDocument } from '../src/services/backup/backupService';
import type { SettingsBackupStatus } from '../src/components/settings/BackupStatusBanner';
import {
  backupNotesToGoogleDriveAsync,
  restoreNotesFromGoogleDriveAsync,
} from '../src/services/backup/googleDriveBackupService';
import {
  loadBackupRuntimeState,
  markBackupFailure,
  markBackupSuccess,
  setBackupRuntimeBanner,
} from '../src/services/backup/backupRuntimeStorage';
import {
  exportBackupToLocalJsonAsync,
  importBackupFromLocalJsonAsync,
} from '../src/services/backup/localBackupAdapter';
import { loadSettings, saveSettings } from '../src/services/noteStorage';
import { rescheduleAllReminderNotifications } from '../src/services/notifications/notificationService';
import { useNoteStore } from '../src/store/noteStore';

const APP_VERSION = (require('../package.json') as { version?: string }).version ?? '1.0.0';

type BusyAction = 'backup-drive' | 'backup-local' | 'restore-drive' | 'restore-local' | null;
type PendingRestoreState = {
  conflict: RestoreConflictMetadata;
  document: BackupDocument;
  sourceLabel: string;
};

function getBusyStatus(busyAction: Exclude<BusyAction, null>): SettingsBackupStatus {
  if (busyAction === 'backup-drive') {
    return {
      kind: 'progress',
      message: 'Đang sao lưu lên Google Drive...',
      operation: 'backup',
    };
  }

  if (busyAction === 'backup-local') {
    return {
      kind: 'progress',
      message: 'Đang lưu file JSON...',
      operation: 'backup',
    };
  }

  if (busyAction === 'restore-drive') {
    return {
      kind: 'progress',
      message: 'Đang tải bản sao lưu từ Google Drive...',
      operation: 'restore',
    };
  }

  return {
    kind: 'progress',
    message: 'Đang đọc file sao lưu JSON...',
    operation: 'restore',
  };
}

function getErrorMessage(error: unknown, fallbackMessage: string): string {
  return error instanceof Error && error.message.trim().length > 0 ? error.message : fallbackMessage;
}

export default function SettingsRoute() {
  const router = useRouter();
  const notes = useNoteStore((state) => state.notes);
  const replaceAllNotes = useNoteStore((state) => state.replaceAllNotes);
  const [settings, setSettings] = useState(() => loadSettings());
  const [busyAction, setBusyAction] = useState<BusyAction>(null);
  const [runtimeBanner, setRuntimeBanner] = useState<SettingsBackupStatus>(
    () => loadBackupRuntimeState().banner
  );
  const [pendingRestore, setPendingRestore] = useState<PendingRestoreState | null>(null);

  const refreshRuntimeBanner = useCallback(() => {
    setRuntimeBanner(loadBackupRuntimeState().banner);
  }, []);

  useFocusEffect(
    useCallback(() => {
      setSettings(loadSettings());
      refreshRuntimeBanner();

      return undefined;
    }, [refreshRuntimeBanner])
  );

  const applyRestoreDocumentAsync = useCallback(
    async (document: BackupDocument) => {
      replaceAllNotes(document.notes);

      try {
        await rescheduleAllReminderNotifications(document.notes, {
          force: true,
        });
      } catch {
        // Note restore should remain successful even when notification re-schedule fails.
      }

      markBackupSuccess(document.notes.length, 'restore');
      setPendingRestore(null);
      refreshRuntimeBanner();
    },
    [refreshRuntimeBanner, replaceAllNotes]
  );

  const handlePreparedRestore = useCallback(
    async (document: BackupDocument, sourceLabel: string) => {
      const prepared = prepareRestore(document, notes);

      if (prepared.conflict == null) {
        await applyRestoreDocumentAsync(prepared.document);
        return;
      }

      setPendingRestore({
        conflict: prepared.conflict,
        document: prepared.document,
        sourceLabel,
      });
    },
    [applyRestoreDocumentAsync, notes]
  );

  const handleBackupToDrive = useCallback(async () => {
    setBusyAction('backup-drive');

    try {
      await backupNotesToGoogleDriveAsync(notes);
      refreshRuntimeBanner();
    } catch {
      refreshRuntimeBanner();
    } finally {
      setBusyAction(null);
    }
  }, [notes, refreshRuntimeBanner]);

  const handleExportLocal = useCallback(async () => {
    setBusyAction('backup-local');

    try {
      await exportBackupToLocalJsonAsync(createBackupDocument(notes));
      setBackupRuntimeBanner({
        kind: 'success',
        message: `✓ Đã lưu file JSON — ${notes.length} ghi chú`,
        operation: 'backup',
        updatedAt: Date.now(),
      });
      refreshRuntimeBanner();
    } catch (error) {
      markBackupFailure(getErrorMessage(error, 'Không thể lưu file JSON.'), 'backup', false);
      refreshRuntimeBanner();
    } finally {
      setBusyAction(null);
    }
  }, [notes, refreshRuntimeBanner]);

  const handleRestoreFromDrive = useCallback(async () => {
    setBusyAction('restore-drive');

    try {
      const document = await restoreNotesFromGoogleDriveAsync();

      if (document != null) {
        await handlePreparedRestore(document, 'Google Drive');
      } else {
        refreshRuntimeBanner();
      }
    } catch {
      refreshRuntimeBanner();
    } finally {
      setBusyAction(null);
    }
  }, [handlePreparedRestore, refreshRuntimeBanner]);

  const handleImportLocal = useCallback(async () => {
    setBusyAction('restore-local');

    try {
      const serializedDocument = await importBackupFromLocalJsonAsync();

      if (serializedDocument == null) {
        return;
      }

      const prepared = prepareRestore(serializedDocument, notes);

      if (prepared.conflict == null) {
        await applyRestoreDocumentAsync(prepared.document);
        return;
      }

      setPendingRestore({
        conflict: prepared.conflict,
        document: prepared.document,
        sourceLabel: 'file JSON',
      });
    } catch (error) {
      markBackupFailure(getErrorMessage(error, 'Không thể khôi phục từ file JSON.'), 'restore', false);
      refreshRuntimeBanner();
    } finally {
      setBusyAction(null);
    }
  }, [applyRestoreDocumentAsync, notes, refreshRuntimeBanner]);

  const visibleStatus = busyAction == null ? runtimeBanner : getBusyStatus(busyAction);

  return (
    <SettingsScreen
      appVersion={APP_VERSION}
      busy={busyAction != null}
      noteCount={notes.length}
      onBack={() => router.back()}
      onBackupToDrive={() => {
        void handleBackupToDrive();
      }}
      onCancelRestore={() => setPendingRestore(null)}
      onConfirmRestore={() => {
        if (pendingRestore == null) {
          return;
        }

        void applyRestoreDocumentAsync(pendingRestore.document);
      }}
      onExportLocal={() => {
        void handleExportLocal();
      }}
      onImportLocal={() => {
        void handleImportLocal();
      }}
      onPrepReminderDefaultChange={(prepReminderDefaultDays) => {
        const nextSettings = {
          ...settings,
          prepReminderDefaultDays,
        };

        saveSettings(nextSettings);
        setSettings(nextSettings);
      }}
      onRestoreFromDrive={() => {
        void handleRestoreFromDrive();
      }}
      onRetryBackup={() => {
        void handleBackupToDrive();
      }}
      prepReminderDefaultDays={settings.prepReminderDefaultDays}
      restoreConflict={
        pendingRestore == null
          ? null
          : {
              ...pendingRestore.conflict,
              sourceLabel: pendingRestore.sourceLabel,
            }
      }
      status={visibleStatus}
    />
  );
}

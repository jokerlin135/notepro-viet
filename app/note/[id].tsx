import { useFocusEffect, useLocalSearchParams, useRouter } from 'expo-router';
import { useCallback, useEffect, useRef, useState } from 'react';
import { AppState } from 'react-native';
import { StyleSheet } from 'react-native';
import ViewShot from 'react-native-view-shot';

import { NoteEditorScreen } from '../../src/components/editor/NoteEditorScreen';
import { ColorPickerSheet } from '../../src/components/note/ColorPickerSheet';
import { DeleteNoteDialog } from '../../src/components/note/DeleteNoteDialog';
import { ShareCardCanvas } from '../../src/components/share/ShareCardCanvas';
import { applyManualNoteColor } from '../../src/services/noteColor';
import {
  getNotificationPermissionStateAsync,
  openNotificationSettingsAsync,
} from '../../src/services/notifications/notificationPermissions';
import { checklistItemsToText, parseChecklistItems } from '../../src/services/noteTransforms';
import { buildShareCardPayload, shareReminderCardAsync } from '../../src/services/share/shareCardService';
import { useNoteStore } from '../../src/store/noteStore';
import {
  REMINDER_SAVE_SNACKBAR_DURATION_MS,
  useUiFeedbackStore,
} from '../../src/store/uiFeedbackStore';

export default function NoteEditorRoute() {
  const { id } = useLocalSearchParams<{ id?: string | string[] }>();
  const router = useRouter();
  const [colorPickerVisible, setColorPickerVisible] = useState(false);
  const [deleteDialogVisible, setDeleteDialogVisible] = useState(false);
  const [isSharing, setIsSharing] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState<string | null>(null);
  const [showNotificationPermissionBanner, setShowNotificationPermissionBanner] = useState(false);
  const shareCardRef = useRef<ViewShot | null>(null);
  const noteId = Array.isArray(id) ? id[0] : id;
  const note = useNoteStore((state) =>
    noteId == null ? undefined : state.notes.find((entry) => entry.id === noteId)
  );
  const updateDraft = useNoteStore((state) => state.updateDraft);
  const deleteNote = useNoteStore((state) => state.deleteNote);
  const consumeReminderSnackbar = useUiFeedbackStore((state) => state.consumeReminderSnackbar);

  useEffect(() => {
    if (noteId == null || note == null) {
      router.replace('/' as const);
    }
  }, [note, noteId, router]);

  useEffect(() => {
    let isMounted = true;

    const refreshPermissionState = async () => {
      if (note?.reminder == null) {
        if (isMounted) {
          setShowNotificationPermissionBanner(false);
        }
        return;
      }

      const permissionState = await getNotificationPermissionStateAsync();
      if (isMounted) {
        setShowNotificationPermissionBanner(!permissionState.granted);
      }
    };

    void refreshPermissionState();

    const subscription = AppState.addEventListener('change', (nextState) => {
      if (nextState === 'active') {
        void refreshPermissionState();
      }
    });

    return () => {
      isMounted = false;
      subscription.remove();
    };
  }, [note?.reminder]);

  useEffect(() => {
    return () => {
      if (noteId == null) {
        return;
      }

      const store = useNoteStore.getState();
      const currentNote = store.notes.find((entry) => entry.id === noteId);

      if (currentNote?.type === 'checklist') {
        const hasChecklistText = checklistItemsToText(parseChecklistItems(currentNote.body)).trim().length > 0;

        if (!hasChecklistText) {
          store.updateDraft(noteId, { body: '' });
        }
      }

      store.discardDraftIfEmpty(noteId);
      store.flushNote(noteId);
    };
  }, [noteId]);

  useFocusEffect(
    useCallback(() => {
      const snackbar = consumeReminderSnackbar();

      if (snackbar == null) {
        return undefined;
      }

      setSnackbarMessage(snackbar.message);
      const timeout = setTimeout(() => {
        setSnackbarMessage((current) => (current === snackbar.message ? null : current));
      }, REMINDER_SAVE_SNACKBAR_DURATION_MS);

      return () => {
        clearTimeout(timeout);
      };
    }, [consumeReminderSnackbar])
  );

  if (noteId == null || note == null) {
    return null;
  }

  const shareCardPayload = note.reminder != null ? buildShareCardPayload(note) : null;

  return (
    <>
      <NoteEditorScreen
        noteId={noteId}
        onBack={() => router.back()}
        onOpenColorPicker={() => setColorPickerVisible(true)}
        onOpenNotificationSettings={() => {
          void openNotificationSettingsAsync();
        }}
        onOpenReminder={() =>
          router.push({
            pathname: '/note/[id]/reminder' as const,
            params: { id: noteId },
          })
        }
        onRequestDelete={() => setDeleteDialogVisible(true)}
        onShareReminder={() => {
          if (note.reminder == null || isSharing) {
            return;
          }

          setIsSharing(true);
          void shareReminderCardAsync({
            captureTarget: shareCardRef,
            note,
          }).finally(() => {
            setIsSharing(false);
          });
        }}
        shareBusy={isSharing}
        showNotificationPermissionBanner={showNotificationPermissionBanner}
        snackbarMessage={snackbarMessage}
      />
      <ColorPickerSheet
        onClose={() => setColorPickerVisible(false)}
        onSelectColor={(color) => {
          updateDraft(noteId, applyManualNoteColor(color));
          setColorPickerVisible(false);
        }}
        selectedColor={note.color}
        visible={colorPickerVisible}
      />
      <DeleteNoteDialog
        noteTitle={note.title}
        onCancel={() => setDeleteDialogVisible(false)}
        onConfirm={() => {
          deleteNote(noteId);
          setDeleteDialogVisible(false);
          router.replace('/' as const);
        }}
        visible={deleteDialogVisible}
      />
      {shareCardPayload != null ? (
        <ViewShot
          options={{
            fileName: 'notepro-share-card',
            format: 'png',
            height: 540,
            quality: 1,
            result: 'tmpfile',
            width: 1080,
          }}
          ref={shareCardRef}
          style={styles.shareCardCapture}
        >
          <ShareCardCanvas payload={shareCardPayload} />
        </ViewShot>
      ) : null}
    </>
  );
}

const styles = StyleSheet.create({
  shareCardCapture: {
    position: 'absolute',
    left: -4000,
    top: 0,
    width: 1080,
    height: 540,
  },
});

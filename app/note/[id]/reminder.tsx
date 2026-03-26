import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useMemo } from 'react';

import { DEFAULT_NOTE_COLOR } from '../../../src/constants/noteColors';
import { ReminderDateScreen } from '../../../src/components/reminder/ReminderDateScreen';
import { applyReminderAutoColor } from '../../../src/services/noteColor';
import { createInitialReminderSelection } from '../../../src/services/lunar/lunarPicker';
import { useNoteStore } from '../../../src/store/noteStore';

const DEFAULT_DAYS_BEFORE_ALERT: 3 = 3;
const DEFAULT_ALERT_HOUR = 7;

export default function ReminderDateRoute() {
  const { id } = useLocalSearchParams<{ id?: string | string[] }>();
  const router = useRouter();
  const noteId = Array.isArray(id) ? id[0] : id;
  const note = useNoteStore((state) =>
    noteId == null ? undefined : state.notes.find((entry) => entry.id === noteId)
  );
  const updateDraft = useNoteStore((state) => state.updateDraft);

  useEffect(() => {
    if (noteId == null || note == null) {
      router.replace('/');
    }
  }, [note, noteId, router]);

  const initialSelection = useMemo(
    () => createInitialReminderSelection(note?.reminder),
    [note?.reminder]
  );

  if (noteId == null || note == null) {
    return null;
  }

  return (
    <ReminderDateScreen
      initialSelection={initialSelection}
      noteTitle={note.title}
      onBack={() => router.back()}
      onConfirm={(selection) => {
        const shouldApplyAutoColor =
          note.reminder == null && !note.autoColor && note.color === DEFAULT_NOTE_COLOR;

        updateDraft(noteId, {
          ...(shouldApplyAutoColor ? applyReminderAutoColor() : {}),
          reminder: {
            alertHour: note.reminder?.alertHour ?? DEFAULT_ALERT_HOUR,
            daysBeforeAlert: note.reminder?.daysBeforeAlert ?? DEFAULT_DAYS_BEFORE_ALERT,
            isLeapMonth: selection.isLeapMonth,
            lunarDay: selection.lunarDay,
            lunarMonth: selection.lunarMonth,
            repeat: 'yearly',
          },
        });
        router.back();
      }}
    />
  );
}

import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect } from 'react';

import { NoteEditorScreen } from '../../src/components/editor/NoteEditorScreen';
import { checklistItemsToText, parseChecklistItems } from '../../src/services/noteTransforms';
import { useNoteStore } from '../../src/store/noteStore';

export default function NoteEditorRoute() {
  const { id } = useLocalSearchParams<{ id?: string | string[] }>();
  const router = useRouter();
  const noteId = Array.isArray(id) ? id[0] : id;
  const note = useNoteStore((state) =>
    noteId == null ? undefined : state.notes.find((entry) => entry.id === noteId)
  );

  useEffect(() => {
    if (noteId == null || note == null) {
      router.replace('/');
    }
  }, [note, noteId, router]);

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

  if (noteId == null || note == null) {
    return null;
  }

  return (
    <NoteEditorScreen
      noteId={noteId}
      onBack={() => router.back()}
      onOpenColorPicker={() => undefined}
      onRequestDelete={() => undefined}
    />
  );
}

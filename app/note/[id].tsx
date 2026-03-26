import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';

import { NoteEditorScreen } from '../../src/components/editor/NoteEditorScreen';
import { ColorPickerSheet } from '../../src/components/note/ColorPickerSheet';
import { DeleteNoteDialog } from '../../src/components/note/DeleteNoteDialog';
import { applyManualNoteColor } from '../../src/services/noteColor';
import { checklistItemsToText, parseChecklistItems } from '../../src/services/noteTransforms';
import { useNoteStore } from '../../src/store/noteStore';

export default function NoteEditorRoute() {
  const { id } = useLocalSearchParams<{ id?: string | string[] }>();
  const router = useRouter();
  const [colorPickerVisible, setColorPickerVisible] = useState(false);
  const [deleteDialogVisible, setDeleteDialogVisible] = useState(false);
  const noteId = Array.isArray(id) ? id[0] : id;
  const note = useNoteStore((state) =>
    noteId == null ? undefined : state.notes.find((entry) => entry.id === noteId)
  );
  const updateDraft = useNoteStore((state) => state.updateDraft);
  const deleteNote = useNoteStore((state) => state.deleteNote);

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
    <>
      <NoteEditorScreen
        noteId={noteId}
        onBack={() => router.back()}
        onOpenColorPicker={() => setColorPickerVisible(true)}
        onOpenReminder={() =>
          router.push({
            pathname: '/note/[id]/reminder',
            params: { id: noteId },
          })
        }
        onRequestDelete={() => setDeleteDialogVisible(true)}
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
          router.replace('/');
        }}
        visible={deleteDialogVisible}
      />
    </>
  );
}

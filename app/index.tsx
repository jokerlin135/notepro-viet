import { useRouter } from 'expo-router';
import { useState } from 'react';

import { HomeScreen } from '../src/components/home/HomeScreen';
import { DeleteNoteDialog } from '../src/components/note/DeleteNoteDialog';
import { useNoteStore } from '../src/store/noteStore';

export default function HomeRoute() {
  const router = useRouter();
  const [menuVisible, setMenuVisible] = useState(false);
  const [pendingDeleteId, setPendingDeleteId] = useState<string | null>(null);
  const notes = useNoteStore((state) => state.notes);
  const createDraft = useNoteStore((state) => state.createDraft);
  const deleteNote = useNoteStore((state) => state.deleteNote);

  const sortedNotes = [...notes].sort((left, right) => right.updatedAt - left.updatedAt);
  const pendingDeleteNote = sortedNotes.find((note) => note.id === pendingDeleteId);

  return (
    <>
      <HomeScreen
        menuVisible={menuVisible}
        notes={sortedNotes}
        onCreateNote={() => {
          setMenuVisible(false);
          const draft = createDraft();
          router.push({
            pathname: '/note/[id]',
            params: { id: draft.id },
          });
        }}
        onOpenNote={(id) => {
          setMenuVisible(false);
          router.push({
            pathname: '/note/[id]',
            params: { id },
          });
        }}
        onRequestDelete={(id) => {
          setMenuVisible(false);
          setPendingDeleteId(id);
        }}
        onToggleMenu={() => setMenuVisible((current) => !current)}
      />
      <DeleteNoteDialog
        noteTitle={pendingDeleteNote?.title}
        onCancel={() => setPendingDeleteId(null)}
        onConfirm={() => {
          if (pendingDeleteId != null) {
            deleteNote(pendingDeleteId);
          }

          setPendingDeleteId(null);
        }}
        visible={pendingDeleteNote != null}
      />
    </>
  );
}

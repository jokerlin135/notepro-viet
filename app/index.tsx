import { useFocusEffect, useRouter } from 'expo-router';
import { useCallback, useState } from 'react';

import { HomeScreen } from '../src/components/home/HomeScreen';
import { DeleteNoteDialog } from '../src/components/note/DeleteNoteDialog';
import { buildHomeFeedProjection } from '../src/services/home/homeFeed';
import { useNoteStore } from '../src/store/noteStore';
import { useUiFeedbackStore } from '../src/store/uiFeedbackStore';

export default function HomeRoute() {
  const router = useRouter();
  const [menuVisible, setMenuVisible] = useState(false);
  const [pendingDeleteId, setPendingDeleteId] = useState<string | null>(null);
  const [highlightedNoteId, setHighlightedNoteId] = useState<string | null>(null);
  const notes = useNoteStore((state) => state.notes);
  const createDraft = useNoteStore((state) => state.createDraft);
  const deleteNote = useNoteStore((state) => state.deleteNote);
  const pendingHomeHighlightNoteId = useUiFeedbackStore((state) => state.pendingHomeHighlightNoteId);
  const consumeHomeHighlight = useUiFeedbackStore((state) => state.consumeHomeHighlight);

  const homeFeed = buildHomeFeedProjection(notes);
  const pendingDeleteNote = homeFeed.items.find((item) => item.note.id === pendingDeleteId)?.note;

  useFocusEffect(
    useCallback(() => {
      if (pendingHomeHighlightNoteId == null) {
        return undefined;
      }

      const nextHighlightId = consumeHomeHighlight();
      if (nextHighlightId == null) {
        return undefined;
      }

      setHighlightedNoteId(nextHighlightId);
      const timeout = setTimeout(() => {
        setHighlightedNoteId((current) => (current === nextHighlightId ? null : current));
      }, 300);

      return () => {
        clearTimeout(timeout);
      };
    }, [consumeHomeHighlight, pendingHomeHighlightNoteId])
  );

  return (
    <>
      <HomeScreen
        header={homeFeed.header}
        highlightedNoteId={highlightedNoteId}
        menuVisible={menuVisible}
        notes={homeFeed.items}
        onCreateNote={() => {
          setMenuVisible(false);
          const draft = createDraft();
          router.push({
            pathname: '/note/[id]' as const,
            params: { id: draft.id },
          });
        }}
        onOpenNote={(id) => {
          setMenuVisible(false);
          router.push({
            pathname: '/note/[id]' as const,
            params: { id },
          });
        }}
        onOpenSettings={() => {
          setMenuVisible(false);
          router.push('/settings' as const);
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

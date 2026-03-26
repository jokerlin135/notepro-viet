import { useRouter } from 'expo-router';
import { useState } from 'react';

import { HomeScreen } from '../src/components/home/HomeScreen';
import { useNoteStore } from '../src/store/noteStore';

export default function HomeRoute() {
  const router = useRouter();
  const [menuVisible, setMenuVisible] = useState(false);
  const notes = useNoteStore((state) => state.notes);
  const createDraft = useNoteStore((state) => state.createDraft);

  const sortedNotes = [...notes].sort((left, right) => right.updatedAt - left.updatedAt);

  return (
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
      onRequestDelete={() => undefined}
      onToggleMenu={() => setMenuVisible((current) => !current)}
    />
  );
}

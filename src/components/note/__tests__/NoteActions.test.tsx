import { act, fireEvent, render } from '@testing-library/react-native';
import { useState } from 'react';

import { HomeScreen } from '../../home/HomeScreen';
import { NOTE_COLORS } from '../../../constants/noteColors';
import { createEmptyDraftNote } from '../../../types/note';
import {
  applyManualNoteColor,
  applyReminderAutoColor,
  resetNoteColorAfterReminderRemoval,
} from '../../../services/noteColor';
import { buildHomeFeedProjection } from '../../../services/home/homeFeed';
import { DeleteNoteDialog } from '../DeleteNoteDialog';

function DeleteFlowHarness() {
  const [notes, setNotes] = useState([
    {
      ...createEmptyDraftNote('delete-note-1', 1),
      title: 'Giỗ cụ',
      body: 'Nhắc chuẩn bị mâm cơm',
      color: '#FFF59D',
    },
  ]);
  const [pendingDeleteId, setPendingDeleteId] = useState<string | null>(null);
  const pendingDeleteNote = notes.find((note) => note.id === pendingDeleteId);
  const projection = buildHomeFeedProjection(notes);

  return (
    <>
      <HomeScreen
        header={projection.header}
        menuVisible={false}
        notes={projection.items}
        onCreateNote={jest.fn()}
        onOpenSettings={jest.fn()}
        onOpenNote={jest.fn()}
        onRequestDelete={(id) => setPendingDeleteId(id)}
        onToggleMenu={jest.fn()}
      />
      <DeleteNoteDialog
        noteTitle={pendingDeleteNote?.title}
        onCancel={() => setPendingDeleteId(null)}
        onConfirm={() => {
          setNotes((current) => current.filter((note) => note.id !== pendingDeleteId));
          setPendingDeleteId(null);
        }}
        visible={pendingDeleteNote != null}
      />
    </>
  );
}

describe('note actions', () => {
  it('applies manual color selection with autoColor disabled', () => {
    expect(applyManualNoteColor(NOTE_COLORS[1].value)).toEqual({
      color: NOTE_COLORS[1].value,
      autoColor: false,
    });
  });

  it('applies reminder auto-color semantics', () => {
    expect(applyReminderAutoColor()).toEqual({
      color: '#E53935',
      autoColor: true,
    });
  });

  it('resets to white only when reminder color was still auto-managed', () => {
    expect(
      resetNoteColorAfterReminderRemoval({
        color: '#E53935',
        autoColor: true,
      })
    ).toEqual({
      color: '#FAFAFA',
      autoColor: false,
    });

    expect(
      resetNoteColorAfterReminderRemoval({
        color: '#BBDEFB',
        autoColor: false,
      })
    ).toEqual({
      color: '#BBDEFB',
      autoColor: false,
    });
  });

  it('defines the 10-color palette including the reminder red', () => {
    expect(NOTE_COLORS).toHaveLength(10);
    expect(NOTE_COLORS[0]?.value).toBe('#FAFAFA');
    expect(NOTE_COLORS.some((option) => option.value === '#E53935')).toBe(true);
  });

  it('removes a note after long-press delete confirmation', () => {
    const { getByTestId, queryByText } = render(<DeleteFlowHarness />);

    act(() => {
      fireEvent(getByTestId('note-card-delete-note-1'), 'onLongPress');
    });
    fireEvent.press(getByTestId('confirm-delete-button'));

    expect(queryByText('Giỗ cụ')).toBeNull();
  });
});

import { act, fireEvent, render } from '@testing-library/react-native';

import { storage } from '../../../services/storage/mmkv';
import { useNoteStore } from '../../../store/noteStore';
import { createEmptyDraftNote } from '../../../types/note';
import { parseChecklistItems } from '../../../services/noteTransforms';
import { NoteEditorScreen } from '../NoteEditorScreen';

describe('NoteEditorScreen', () => {
  beforeEach(() => {
    jest.useFakeTimers();
    storage.clearAll();
    act(() => {
      useNoteStore.setState({ notes: [] });
    });
  });

  afterEach(() => {
    jest.runOnlyPendingTimers();
    jest.useRealTimers();
    storage.clearAll();
    act(() => {
      useNoteStore.setState({ notes: [] });
    });
  });

  it('updates title and text body through the note store', () => {
    const note = {
      ...createEmptyDraftNote('note-editor-1', 1),
      title: 'Giỗ bà',
      body: 'Chuẩn bị mâm cơm',
    };

    act(() => {
      useNoteStore.setState({ notes: [note] });
    });

    const { getByTestId } = render(
      <NoteEditorScreen
        noteId={note.id}
        onBack={jest.fn()}
        onOpenColorPicker={jest.fn()}
        onOpenNotificationSettings={jest.fn()}
        onOpenReminder={jest.fn()}
        onRequestDelete={jest.fn()}
      />
    );

    fireEvent.changeText(getByTestId('note-title-input'), 'Giỗ bà nội');
    fireEvent.changeText(getByTestId('text-note-body-input'), 'Chuẩn bị mâm cơm và hoa');

    const updatedNote = useNoteStore.getState().notes[0];

    expect(updatedNote?.title).toBe('Giỗ bà nội');
    expect(updatedNote?.body).toBe('Chuẩn bị mâm cơm và hoa');
  });

  it('switches between Văn bản and Danh sách while preserving content', () => {
    const note = {
      ...createEmptyDraftNote('note-editor-2', 1),
      title: 'Giỗ ông',
      body: 'Mua nhang\nNấu chè',
      type: 'text' as const,
    };

    act(() => {
      useNoteStore.setState({ notes: [note] });
    });

    const { getByText, getByTestId } = render(
      <NoteEditorScreen
        noteId={note.id}
        onBack={jest.fn()}
        onOpenColorPicker={jest.fn()}
        onOpenNotificationSettings={jest.fn()}
        onOpenReminder={jest.fn()}
        onRequestDelete={jest.fn()}
      />
    );

    fireEvent.press(getByTestId('note-type-checklist-button'));

    let updatedNote = useNoteStore.getState().notes[0];
    expect(getByText('Danh sách')).toBeTruthy();
    expect(updatedNote?.type).toBe('checklist');
    expect(parseChecklistItems(updatedNote?.body ?? '').map((item) => item.text)).toEqual([
      'Mua nhang',
      'Nấu chè',
    ]);

    fireEvent.press(getByTestId('note-type-text-button'));

    updatedNote = useNoteStore.getState().notes[0];
    expect(getByText('Văn bản')).toBeTruthy();
    expect(updatedNote?.type).toBe('text');
    expect(updatedNote?.body).toBe('Mua nhang\nNấu chè');
  });
});

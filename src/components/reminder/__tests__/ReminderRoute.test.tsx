import { act, fireEvent, render } from '@testing-library/react-native';

import NoteEditorRoute from '../../../../app/note/[id]';
import ReminderDateRoute from '../../../../app/note/[id]/reminder';
import { storage } from '../../../services/storage/mmkv';
import { useNoteStore } from '../../../store/noteStore';
import { createEmptyDraftNote } from '../../../types/note';

const mockRouter = {
  back: jest.fn(),
  push: jest.fn(),
  replace: jest.fn(),
};

const mockUseLocalSearchParams = jest.fn(() => ({ id: 'reminder-note-1' }));

jest.mock('expo-router', () => ({
  useLocalSearchParams: () => mockUseLocalSearchParams(),
  useRouter: () => mockRouter,
}));

jest.mock('../../../../src/components/note/ColorPickerSheet', () => ({
  ColorPickerSheet: () => null,
}));

jest.mock('../../../../src/components/note/DeleteNoteDialog', () => ({
  DeleteNoteDialog: () => null,
}));

describe('Reminder routes', () => {
  beforeEach(() => {
    jest.useFakeTimers();
    jest.setSystemTime(new Date('2026-03-26T08:00:00Z'));
    storage.clearAll();
    mockRouter.back.mockClear();
    mockRouter.push.mockClear();
    mockRouter.replace.mockClear();
    mockUseLocalSearchParams.mockReturnValue({ id: 'reminder-note-1' });

    act(() => {
      useNoteStore.setState({
        notes: [
          {
            ...createEmptyDraftNote('reminder-note-1', 1),
            title: 'Giỗ ông nội',
            body: 'Chuẩn bị hoa quả',
          },
        ],
      });
    });
  });

  afterEach(() => {
    act(() => {
      jest.runOnlyPendingTimers();
    });
    jest.useRealTimers();
    storage.clearAll();
    act(() => {
      useNoteStore.setState({ notes: [] });
    });
  });

  it('opens the reminder route from the note editor flow', () => {
    const { getByTestId, unmount } = render(<NoteEditorRoute />);

    fireEvent.press(getByTestId('open-reminder-button'));

    expect(mockRouter.push).toHaveBeenCalledWith({
      params: { id: 'reminder-note-1' },
      pathname: '/note/[id]/reminder',
    });

    unmount();
  });

  it('persists the selected lunar tuple and shows the editor summary', () => {
    const { getByTestId, getByText, unmount } = render(<ReminderDateRoute />);

    fireEvent.press(getByTestId('lunar-month-option-2'));
    fireEvent.press(getByTestId('lunar-day-option-29'));
    fireEvent.press(getByTestId('save-reminder-button'));

    expect(mockRouter.back).toHaveBeenCalledTimes(1);
    expect(useNoteStore.getState().notes[0]).toMatchObject({
      autoColor: true,
      color: '#E53935',
      reminder: {
        alertHour: 7,
        daysBeforeAlert: 3,
        isLeapMonth: false,
        lunarDay: 29,
        lunarMonth: 2,
        repeat: 'yearly',
      },
    });

    unmount();

    const editorView = render(<NoteEditorRoute />);

    expect(editorView.getByText('Ngày 29 tháng Hai')).toBeTruthy();
    expect(editorView.getByText('Năm nay: 16/04/2026')).toBeTruthy();
  });
});

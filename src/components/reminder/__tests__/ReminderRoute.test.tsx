import { act, fireEvent, render } from '@testing-library/react-native';
import * as Notifications from 'expo-notifications';

import NoteEditorRoute from '../../../../app/note/[id]';
import ReminderDateRoute from '../../../../app/note/[id]/reminder';
import { storage } from '../../../services/storage/mmkv';
import { useNoteStore } from '../../../store/noteStore';
import { useUiFeedbackStore } from '../../../store/uiFeedbackStore';
import { createEmptyDraftNote } from '../../../types/note';

const mockRouter = {
  back: jest.fn(),
  push: jest.fn(),
  replace: jest.fn(),
};

const mockUseLocalSearchParams = jest.fn(() => ({ id: 'reminder-note-1' }));

jest.mock('expo-router', () => ({
  useFocusEffect: (effect: () => void | (() => void)) => {
    const React = require('react');
    React.useEffect(() => effect(), [effect]);
  },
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
    jest.clearAllMocks();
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
      useUiFeedbackStore.setState({
        pendingHomeHighlightNoteId: null,
        pendingReminderSnackbar: null,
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
      useUiFeedbackStore.setState({
        pendingHomeHighlightNoteId: null,
        pendingReminderSnackbar: null,
      });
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

  it('persists the selected lunar tuple and shows the editor summary', async () => {
    const { getByTestId, getByText, unmount } = render(<ReminderDateRoute />);

    fireEvent.press(getByTestId('lunar-month-option-2'));
    fireEvent.press(getByTestId('lunar-day-option-29'));
    await act(async () => {
      fireEvent.press(getByTestId('save-reminder-button'));
    });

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
      prepDaysBefore: 3,
    });
    expect(Notifications.scheduleNotificationAsync).toHaveBeenCalledTimes(1);

    unmount();

    const editorView = render(<NoteEditorRoute />);
    await act(async () => {});

    expect(editorView.getByText('Ngày 29 tháng Hai')).toBeTruthy();
    expect(editorView.getByText('Năm nay: 16/04/2026')).toBeTruthy();
    expect(editorView.getByText('Nhắc chính: trước 3 ngày lúc 07:00')).toBeTruthy();
    expect(editorView.getByText('✓ Nhắc nhở đã đặt — 29/02 Âm mỗi năm')).toBeTruthy();
    expect(useUiFeedbackStore.getState().pendingHomeHighlightNoteId).toBe('reminder-note-1');
    expect(useUiFeedbackStore.getState().pendingReminderSnackbar).toBeNull();

    act(() => {
      jest.advanceTimersByTime(2500);
    });

    expect(editorView.queryByText('✓ Nhắc nhở đã đặt — 29/02 Âm mỗi năm')).toBeNull();
  });

  it('keeps reminder save successful and shows the editor banner when notification permission is denied', async () => {
    (Notifications.getPermissionsAsync as jest.Mock).mockResolvedValue({
      canAskAgain: true,
      granted: false,
    });
    (Notifications.requestPermissionsAsync as jest.Mock).mockResolvedValue({
      canAskAgain: false,
      granted: false,
    });

    const reminderView = render(<ReminderDateRoute />);

    await act(async () => {
      fireEvent.press(reminderView.getByTestId('save-reminder-button'));
    });

    reminderView.unmount();

    const editorView = render(<NoteEditorRoute />);
    await act(async () => {});

    expect(useNoteStore.getState().notes[0]?.reminder).toBeDefined();
    expect(await editorView.findByTestId('notification-permission-banner')).toBeTruthy();
    expect(editorView.getByText('Bật ngay')).toBeTruthy();
    expect(editorView.getByText('✓ Nhắc nhở đã đặt — 08/02 Âm mỗi năm')).toBeTruthy();
  });
});

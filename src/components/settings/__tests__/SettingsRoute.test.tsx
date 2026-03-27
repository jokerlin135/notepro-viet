import { act, fireEvent, render } from '@testing-library/react-native';

import HomeRoute from '../../../../app/index';
import SettingsRoute from '../../../../app/settings';
import { queueGoogleDriveBackupRetry } from '../../../services/backup/backupRuntimeStorage';
import { loadSettings, saveSettings } from '../../../services/noteStorage';
import { storage } from '../../../services/storage/mmkv';
import { useNoteStore } from '../../../store/noteStore';
import { createEmptyDraftNote } from '../../../types/note';

const mockRouter = {
  back: jest.fn(),
  push: jest.fn(),
  replace: jest.fn(),
};

jest.mock('expo-router', () => ({
  useFocusEffect: (effect: () => void | (() => void)) => {
    const React = require('react');
    React.useEffect(() => effect(), [effect]);
  },
  useRouter: () => mockRouter,
}));

jest.mock('../../../../src/components/note/DeleteNoteDialog', () => ({
  DeleteNoteDialog: () => null,
}));

jest.mock('../../../../src/services/notifications/notificationService', () => ({
  rescheduleAllReminderNotifications: jest.fn(async () => ({
    lastRescheduleTime: 1,
    scheduled: 0,
    skipped: false,
  })),
}));

jest.mock('../../../../src/services/backup/googleDriveBackupService', () => ({
  backupNotesToGoogleDriveAsync: jest.fn(async () => ({
    noteCount: 1,
    status: 'success',
  })),
  restoreNotesFromGoogleDriveAsync: jest.fn(async () => null),
}));

jest.mock('../../../../src/services/backup/localBackupAdapter', () => ({
  exportBackupToLocalJsonAsync: jest.fn(async () => ({
    fileUri: 'file:///cache/colornote-backup.json',
    shared: true,
  })),
  importBackupFromLocalJsonAsync: jest.fn(async () => null),
}));

describe('Settings routes', () => {
  beforeEach(() => {
    storage.clearAll();
    jest.clearAllMocks();
    mockRouter.back.mockClear();
    mockRouter.push.mockClear();
    mockRouter.replace.mockClear();
    saveSettings({
      prepReminderDefaultDays: 3,
      schemaVersion: 1,
    });

    act(() => {
      useNoteStore.setState({
        notes: [
          {
            ...createEmptyDraftNote('settings-note-1', 1),
            title: 'Giỗ ông bà',
            body: 'Chuẩn bị hoa quả',
          },
        ],
      });
    });
  });

  afterEach(() => {
    storage.clearAll();
    act(() => {
      useNoteStore.setState({
        notes: [],
      });
    });
  });

  it('opens the real settings route from the home overflow menu', () => {
    const view = render(<HomeRoute />);

    fireEvent.press(view.getByTestId('overflow-menu-button'));
    fireEvent.press(view.getByTestId('open-settings-menu-item'));

    expect(mockRouter.push).toHaveBeenCalledWith('/settings');
  });

  it('persists prep reminder default changes through the settings document', () => {
    const view = render(<SettingsRoute />);

    fireEvent.press(view.getByTestId('settings-prep-default-option-5'));

    expect(loadSettings().prepReminderDefaultDays).toBe(5);
  });

  it('shows queued retry state and retries the drive backup seam', async () => {
    const { backupNotesToGoogleDriveAsync } = jest.requireMock(
      '../../../../src/services/backup/googleDriveBackupService'
    ) as {
      backupNotesToGoogleDriveAsync: jest.Mock;
    };

    queueGoogleDriveBackupRetry(1, 1);

    const view = render(<SettingsRoute />);

    expect(view.getByText('Không có mạng. Sẽ sao lưu khi có kết nối.')).toBeTruthy();

    await act(async () => {
      fireEvent.press(view.getByTestId('backup-status-retry-button'));
    });

    expect(backupNotesToGoogleDriveAsync).toHaveBeenCalledTimes(1);
  });

  it('restores notes from local JSON after overwrite confirmation', async () => {
    const { importBackupFromLocalJsonAsync } = jest.requireMock(
      '../../../../src/services/backup/localBackupAdapter'
    ) as {
      importBackupFromLocalJsonAsync: jest.Mock;
    };

    importBackupFromLocalJsonAsync.mockResolvedValueOnce(
      JSON.stringify({
        exportedAt: new Date('2026-03-27T08:00:00.000Z').getTime(),
        notes: [
          {
            ...createEmptyDraftNote('restored-note-1', 10),
            title: 'Giỗ cụ',
            body: 'Bản sao lưu',
          },
          {
            ...createEmptyDraftNote('restored-note-2', 11),
            title: 'Giỗ bà',
            body: 'Khôi phục',
          },
        ],
        schemaVersion: 1,
      })
    );

    const view = render(<SettingsRoute />);

    await act(async () => {
      fireEvent.press(view.getByTestId('restore-local-button'));
    });

    expect(view.getByText('Ghi đè 2 ghi chú từ 27/03/2026?')).toBeTruthy();

    await act(async () => {
      fireEvent.press(view.getByTestId('confirm-restore-button'));
    });

    expect(useNoteStore.getState().notes).toHaveLength(2);
    expect(useNoteStore.getState().notes[0]?.title).toBe('Giỗ cụ');
  });
});

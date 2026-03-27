import { fireEvent, render } from '@testing-library/react-native';

import { SettingsScreen } from '../SettingsScreen';

describe('SettingsScreen', () => {
  it('renders backup, restore, prep defaults, and app version on one screen', () => {
    const { getByText, getByTestId } = render(
      <SettingsScreen
        appVersion="1.0.0"
        busy={false}
        noteCount={4}
        onBack={jest.fn()}
        onBackupToDrive={jest.fn()}
        onCancelRestore={jest.fn()}
        onConfirmRestore={jest.fn()}
        onExportLocal={jest.fn()}
        onImportLocal={jest.fn()}
        onPrepReminderDefaultChange={jest.fn()}
        onRestoreFromDrive={jest.fn()}
        prepReminderDefaultDays={3}
        restoreConflict={null}
        status={{ kind: 'idle' }}
      />
    );

    expect(getByText('Cài đặt & Sao lưu')).toBeTruthy();
    expect(getByText('Sao lưu Google Drive')).toBeTruthy();
    expect(getByText('Lưu file JSON')).toBeTruthy();
    expect(getByText('Khôi phục từ Drive')).toBeTruthy();
    expect(getByText('Chọn file JSON')).toBeTruthy();
    expect(getByText('Nhắc chuẩn bị mặc định')).toBeTruthy();
    expect(getByTestId('settings-app-version').props.children).toBe('1.0.0');
  });

  it('emits prep reminder default changes through the selector seam', () => {
    const onPrepReminderDefaultChange = jest.fn();
    const { getByTestId } = render(
      <SettingsScreen
        appVersion="1.0.0"
        busy={false}
        noteCount={1}
        onBack={jest.fn()}
        onBackupToDrive={jest.fn()}
        onCancelRestore={jest.fn()}
        onConfirmRestore={jest.fn()}
        onExportLocal={jest.fn()}
        onImportLocal={jest.fn()}
        onPrepReminderDefaultChange={onPrepReminderDefaultChange}
        onRestoreFromDrive={jest.fn()}
        prepReminderDefaultDays={3}
        restoreConflict={null}
        status={{
          kind: 'queued',
          message: 'Không có mạng. Sẽ sao lưu khi có kết nối.',
          operation: 'backup',
          retryable: true,
          updatedAt: 1,
        }}
      />
    );

    fireEvent.press(getByTestId('settings-prep-default-option-5'));

    expect(onPrepReminderDefaultChange).toHaveBeenCalledWith(5);
  });

  it('renders the restore conflict dialog with overwrite copy', () => {
    const onCancelRestore = jest.fn();
    const onConfirmRestore = jest.fn();
    const { getByText, getByTestId } = render(
      <SettingsScreen
        appVersion="1.0.0"
        busy={false}
        noteCount={2}
        onBack={jest.fn()}
        onBackupToDrive={jest.fn()}
        onCancelRestore={onCancelRestore}
        onConfirmRestore={onConfirmRestore}
        onExportLocal={jest.fn()}
        onImportLocal={jest.fn()}
        onPrepReminderDefaultChange={jest.fn()}
        onRestoreFromDrive={jest.fn()}
        onRetryBackup={jest.fn()}
        prepReminderDefaultDays={3}
        restoreConflict={{
          backupNoteCount: 3,
          existingNoteCount: 2,
          exportedAt: 1,
          exportedAtLabel: '27/03/2026',
          sourceLabel: 'Google Drive',
        }}
        status={{
          kind: 'error',
          message: 'Sao lưu thất bại',
          operation: 'backup',
          retryable: true,
          updatedAt: 1,
        }}
      />
    );

    expect(getByText('Ghi đè 3 ghi chú từ 27/03/2026?')).toBeTruthy();
    fireEvent.press(getByTestId('backup-status-retry-button'));
    fireEvent.press(getByTestId('cancel-restore-button'));
    fireEvent.press(getByTestId('confirm-restore-button'));

    expect(onCancelRestore).toHaveBeenCalledTimes(1);
    expect(onConfirmRestore).toHaveBeenCalledTimes(1);
  });
});

import * as AuthSession from 'expo-auth-session';
import * as DocumentPicker from 'expo-document-picker';
import * as FileSystem from 'expo-file-system/legacy';
import * as Network from 'expo-network';
import * as Sharing from 'expo-sharing';

import {
  BACKUP_FILE_NAME,
  buildRestoreConflictMetadata,
  createBackupDocument,
  parseBackupDocument,
  serializeBackupDocument,
} from '../backup/backupService';
import {
  backupNotesToGoogleDriveAsync,
  flushQueuedGoogleDriveBackupAsync,
  restoreNotesFromGoogleDriveAsync,
} from '../backup/googleDriveBackupService';
import { exportBackupToLocalJsonAsync, importBackupFromLocalJsonAsync } from '../backup/localBackupAdapter';
import { loadBackupRuntimeState } from '../backup/backupRuntimeStorage';
import { storage } from '../storage/mmkv';
import { createEmptyDraftNote } from '../../types/note';

describe('backupService', () => {
  const originalFetch = globalThis.fetch;
  const originalClientId = process.env.EXPO_PUBLIC_GOOGLE_DRIVE_CLIENT_ID;

  beforeEach(() => {
    storage.clearAll();
    jest.clearAllMocks();
    process.env.EXPO_PUBLIC_GOOGLE_DRIVE_CLIENT_ID = 'test-google-client-id';
    globalThis.fetch = jest.fn() as jest.MockedFunction<typeof fetch>;

    (Network.getNetworkStateAsync as jest.Mock).mockResolvedValue({
      isConnected: true,
      isInternetReachable: true,
      type: 'WIFI',
    });
    (AuthSession.exchangeCodeAsync as jest.Mock).mockResolvedValue({
      accessToken: 'drive-token',
    });
    ((AuthSession as unknown as { __internal: { promptAsync: jest.Mock } }).__internal.promptAsync as jest.Mock).mockResolvedValue({
      params: {
        code: 'auth-code',
      },
      type: 'success',
    });
    (Sharing.isAvailableAsync as jest.Mock).mockResolvedValue(true);
  });

  afterEach(() => {
    storage.clearAll();
    process.env.EXPO_PUBLIC_GOOGLE_DRIVE_CLIENT_ID = originalClientId;
    globalThis.fetch = originalFetch;
  });

  it('builds the canonical backup payload and parses it back', () => {
    const note = {
      ...createEmptyDraftNote('backup-note-1', 1),
      title: 'Giỗ ông nội',
      body: 'Chuẩn bị mâm cơm',
    };
    const document = createBackupDocument([note], 123);

    expect(document).toEqual({
      exportedAt: 123,
      notes: [note],
      schemaVersion: 1,
    });
    expect(parseBackupDocument(serializeBackupDocument(document))).toEqual(document);
  });

  it('rejects incompatible backup schema versions', () => {
    expect(() =>
      parseBackupDocument(
        JSON.stringify({
          exportedAt: 1,
          notes: [],
          schemaVersion: 2,
        })
      )
    ).toThrow('Phiên bản backup không tương thích.');
  });

  it('builds restore conflict metadata from the exported timestamp', () => {
    const document = createBackupDocument(
      [
        {
          ...createEmptyDraftNote('backup-note-2', 1),
          title: 'Giỗ bà',
        },
        {
          ...createEmptyDraftNote('backup-note-3', 2),
          title: 'Giỗ cụ',
        },
      ],
      new Date('2026-03-27T08:00:00.000Z').getTime()
    );

    expect(buildRestoreConflictMetadata(1, document)).toEqual({
      backupNoteCount: 2,
      existingNoteCount: 1,
      exportedAt: new Date('2026-03-27T08:00:00.000Z').getTime(),
      exportedAtLabel: '27/03/2026',
    });
  });

  it('uses the local JSON fallback contract for export and import', async () => {
    const document = createBackupDocument(
      [
        {
          ...createEmptyDraftNote('backup-note-4', 4),
          title: 'Giỗ bên ngoại',
        },
      ],
      456
    );

    (DocumentPicker.getDocumentAsync as jest.Mock).mockResolvedValueOnce({
      assets: [{ uri: 'file:///documents/import.json' }],
      canceled: false,
    });
    (FileSystem.readAsStringAsync as jest.Mock).mockResolvedValueOnce(serializeBackupDocument(document));

    const exportResult = await exportBackupToLocalJsonAsync(document);
    const importedPayload = await importBackupFromLocalJsonAsync();

    expect(exportResult.fileUri).toContain(BACKUP_FILE_NAME);
    expect(FileSystem.writeAsStringAsync).toHaveBeenCalledWith(
      expect.stringContaining(BACKUP_FILE_NAME),
      expect.stringContaining('"schemaVersion": 1'),
      expect.objectContaining({
        encoding: 'utf8',
      })
    );
    expect(Sharing.shareAsync).toHaveBeenCalledTimes(1);
    expect(importedPayload).toContain('"title": "Giỗ bên ngoại"');
  });

  it('backs up notes to Google Drive appdata through the adapter boundary', async () => {
    const note = {
      ...createEmptyDraftNote('backup-note-5', 5),
      title: 'Giỗ nội',
      body: 'Mang lễ',
    };

    (globalThis.fetch as jest.Mock)
      .mockResolvedValueOnce({
        json: async () => ({ files: [] }),
        ok: true,
      })
      .mockResolvedValueOnce({
        ok: true,
        text: async () => '',
      });

    const result = await backupNotesToGoogleDriveAsync([note]);

    expect(result).toEqual({
      noteCount: 1,
      status: 'success',
    });
    expect(globalThis.fetch).toHaveBeenNthCalledWith(
      1,
      expect.stringContaining('spaces=appDataFolder'),
      expect.objectContaining({
        headers: expect.objectContaining({
          Authorization: 'Bearer drive-token',
        }),
      })
    );
    expect(globalThis.fetch).toHaveBeenNthCalledWith(
      2,
      expect.stringContaining('upload/drive/v3/files?uploadType=multipart'),
      expect.objectContaining({
        body: expect.stringContaining('"parents":["appDataFolder"]'),
        headers: expect.objectContaining({
          Authorization: 'Bearer drive-token',
          'Content-Type': expect.stringContaining('multipart/related'),
        }),
        method: 'POST',
      })
    );
    expect(loadBackupRuntimeState().banner).toEqual({
      kind: 'success',
      message: '✓ Sao lưu thành công — 1 ghi chú',
      operation: 'backup',
      updatedAt: expect.any(Number),
    });
  });

  it('returns null when no Google Drive backup exists', async () => {
    (globalThis.fetch as jest.Mock).mockResolvedValueOnce({
      json: async () => ({ files: [] }),
      ok: true,
    });

    const result = await restoreNotesFromGoogleDriveAsync();

    expect(result).toBeNull();
    expect(loadBackupRuntimeState().banner).toEqual({
      kind: 'info',
      message: 'Không tìm thấy bản sao lưu nào',
      operation: 'restore',
      updatedAt: expect.any(Number),
    });
  });

  it('queues an offline backup and flushes the retry on the next foreground-safe attempt', async () => {
    const note = {
      ...createEmptyDraftNote('backup-note-6', 6),
      title: 'Giỗ cha',
      body: 'Nhắc gia đình',
    };

    (Network.getNetworkStateAsync as jest.Mock).mockResolvedValueOnce({
      isConnected: false,
      isInternetReachable: false,
      type: 'NONE',
    });

    const queuedResult = await backupNotesToGoogleDriveAsync([note]);

    expect(queuedResult).toEqual({
      noteCount: 1,
      status: 'queued',
    });
    expect(loadBackupRuntimeState().pendingRetry).toEqual({
      kind: 'drive-backup',
      noteCount: 1,
      queuedAt: expect.any(Number),
    });

    (Network.getNetworkStateAsync as jest.Mock).mockResolvedValue({
      isConnected: true,
      isInternetReachable: true,
      type: 'WIFI',
    });
    (globalThis.fetch as jest.Mock)
      .mockResolvedValueOnce({
        json: async () => ({ files: [] }),
        ok: true,
      })
      .mockResolvedValueOnce({
        ok: true,
        text: async () => '',
      });

    const flushResult = await flushQueuedGoogleDriveBackupAsync([note]);

    expect(flushResult).toEqual({
      attempted: true,
      status: 'success',
    });
    expect(loadBackupRuntimeState().pendingRetry).toBeNull();
  });
});

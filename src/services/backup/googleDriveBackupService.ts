import { AuthRequest, ResponseType, exchangeCodeAsync, makeRedirectUri } from 'expo-auth-session';
import * as Network from 'expo-network';
import { Platform } from 'react-native';

import type { Note } from '../../types/note';
import {
  BACKUP_FILE_NAME,
  createBackupDocument,
  parseBackupDocument,
  serializeBackupDocument,
  type BackupDocument,
} from './backupService';
import {
  clearPendingBackupRetry,
  loadBackupRuntimeState,
  markBackupFailure,
  markBackupInfo,
  markBackupSuccess,
  queueGoogleDriveBackupRetry,
} from './backupRuntimeStorage';

const GOOGLE_DRIVE_DISCOVERY = {
  authorizationEndpoint: 'https://accounts.google.com/o/oauth2/v2/auth',
  revocationEndpoint: 'https://oauth2.googleapis.com/revoke',
  tokenEndpoint: 'https://oauth2.googleapis.com/token',
};

const GOOGLE_DRIVE_SCOPE = 'https://www.googleapis.com/auth/drive.appdata';
const GOOGLE_DRIVE_FILES_ENDPOINT = 'https://www.googleapis.com/drive/v3/files';
const GOOGLE_DRIVE_UPLOAD_ENDPOINT = 'https://www.googleapis.com/upload/drive/v3/files';

type BackupAttemptOptions = {
  queueOnOffline?: boolean;
};

type GoogleDriveBackupSuccess = {
  noteCount: number;
  status: 'success';
};

type GoogleDriveBackupQueued = {
  noteCount: number;
  status: 'queued';
};

type GoogleDriveBackupResult = GoogleDriveBackupQueued | GoogleDriveBackupSuccess;

type DriveFileSummary = {
  id: string;
  modifiedTime?: string;
  name?: string;
};

export class GoogleDriveBackupError extends Error {
  code:
    | 'auth_cancelled'
    | 'config_missing'
    | 'invalid_response'
    | 'network_unavailable'
    | 'request_failed';

  constructor(
    code:
      | 'auth_cancelled'
      | 'config_missing'
      | 'invalid_response'
      | 'network_unavailable'
      | 'request_failed',
    message: string
  ) {
    super(message);
    this.name = 'GoogleDriveBackupError';
    this.code = code;
  }
}

function getGoogleDriveClientId(): string | null {
  const genericClientId = process.env.EXPO_PUBLIC_GOOGLE_DRIVE_CLIENT_ID;
  const platformClientId =
    Platform.OS === 'android'
      ? process.env.EXPO_PUBLIC_GOOGLE_DRIVE_ANDROID_CLIENT_ID
      : Platform.OS === 'ios'
        ? process.env.EXPO_PUBLIC_GOOGLE_DRIVE_IOS_CLIENT_ID
        : process.env.EXPO_PUBLIC_GOOGLE_DRIVE_WEB_CLIENT_ID;

  return platformClientId ?? genericClientId ?? process.env.EXPO_PUBLIC_GOOGLE_DRIVE_WEB_CLIENT_ID ?? null;
}

function getGoogleDriveRedirectUri(): string {
  return makeRedirectUri({
    path: 'settings',
    scheme: 'notepro',
  });
}

async function ensureNetworkAsync(): Promise<void> {
  const networkState = await Network.getNetworkStateAsync();
  const isConnected = networkState.isConnected !== false;
  const isInternetReachable = networkState.isInternetReachable !== false;

  if (!isConnected || !isInternetReachable) {
    throw new GoogleDriveBackupError(
      'network_unavailable',
      'Không có mạng để kết nối Google Drive.'
    );
  }
}

function assertGoogleDriveConfigured(): string {
  const clientId = getGoogleDriveClientId();

  if (clientId == null) {
    throw new GoogleDriveBackupError(
      'config_missing',
      'Thiếu cấu hình Google Drive cho bản build hiện tại.'
    );
  }

  return clientId;
}

async function authenticateWithGoogleDriveAsync(): Promise<string> {
  const clientId = assertGoogleDriveConfigured();
  const redirectUri = getGoogleDriveRedirectUri();
  const request = new AuthRequest({
    clientId,
    extraParams: {
      access_type: 'offline',
      prompt: 'consent',
    },
    redirectUri,
    responseType: ResponseType.Code,
    scopes: [GOOGLE_DRIVE_SCOPE],
    usePKCE: true,
  });

  const authResult = await request.promptAsync(GOOGLE_DRIVE_DISCOVERY);

  if (authResult.type !== 'success' || typeof authResult.params.code !== 'string') {
    throw new GoogleDriveBackupError('auth_cancelled', 'Đã huỷ kết nối Google Drive.');
  }

  const tokenResponse = await exchangeCodeAsync(
    {
      clientId,
      code: authResult.params.code,
      extraParams: request.codeVerifier
        ? {
            code_verifier: request.codeVerifier,
          }
        : undefined,
      redirectUri,
    },
    GOOGLE_DRIVE_DISCOVERY
  );

  if (typeof tokenResponse.accessToken !== 'string' || tokenResponse.accessToken.length === 0) {
    throw new GoogleDriveBackupError('invalid_response', 'Không lấy được access token Google Drive.');
  }

  return tokenResponse.accessToken;
}

async function fetchDriveJsonAsync<T>(accessToken: string, url: string, init?: RequestInit): Promise<T> {
  const response = await fetch(url, {
    ...init,
    headers: {
      Authorization: `Bearer ${accessToken}`,
      ...(init?.headers ?? {}),
    },
  });

  if (!response.ok) {
    throw new GoogleDriveBackupError(
      'request_failed',
      `Google Drive trả về lỗi ${response.status}.`
    );
  }

  return response.json() as Promise<T>;
}

async function listAppDataBackupsAsync(accessToken: string): Promise<DriveFileSummary[]> {
  const query = encodeURIComponent(`name='${BACKUP_FILE_NAME}' and 'appDataFolder' in parents and trashed=false`);
  const response = await fetchDriveJsonAsync<{ files?: DriveFileSummary[] }>(
    accessToken,
    `${GOOGLE_DRIVE_FILES_ENDPOINT}?spaces=appDataFolder&fields=files(id,name,modifiedTime)&q=${query}`
  );

  return Array.isArray(response.files) ? response.files : [];
}

async function findExistingBackupAsync(accessToken: string): Promise<DriveFileSummary | null> {
  const files = await listAppDataBackupsAsync(accessToken);

  if (files.length === 0) {
    return null;
  }

  return [...files].sort((left, right) => {
    const leftTime = left.modifiedTime == null ? 0 : Date.parse(left.modifiedTime);
    const rightTime = right.modifiedTime == null ? 0 : Date.parse(right.modifiedTime);

    return rightTime - leftTime;
  })[0] ?? null;
}

function buildMultipartBody(document: BackupDocument, existingFileId?: string | null): {
  body: string;
  boundary: string;
  method: 'PATCH' | 'POST';
  url: string;
} {
  const boundary = `notepro-backup-${Date.now()}`;
  const metadata = existingFileId
    ? {
        mimeType: 'application/json',
        name: BACKUP_FILE_NAME,
      }
    : {
        mimeType: 'application/json',
        name: BACKUP_FILE_NAME,
        parents: ['appDataFolder'],
      };

  const body = [
    `--${boundary}`,
    'Content-Type: application/json; charset=UTF-8',
    '',
    JSON.stringify(metadata),
    `--${boundary}`,
    'Content-Type: application/json; charset=UTF-8',
    '',
    serializeBackupDocument(document),
    `--${boundary}--`,
    '',
  ].join('\r\n');

  return {
    body,
    boundary,
    method: existingFileId != null ? 'PATCH' : 'POST',
    url:
      existingFileId != null
        ? `${GOOGLE_DRIVE_UPLOAD_ENDPOINT}/${existingFileId}?uploadType=multipart&fields=id,name`
        : `${GOOGLE_DRIVE_UPLOAD_ENDPOINT}?uploadType=multipart&fields=id,name`,
  };
}

async function uploadBackupDocumentAsync(
  accessToken: string,
  document: BackupDocument
): Promise<void> {
  const existingFile = await findExistingBackupAsync(accessToken);
  const multipart = buildMultipartBody(document, existingFile?.id);
  const response = await fetch(multipart.url, {
    body: multipart.body,
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': `multipart/related; boundary=${multipart.boundary}`,
    },
    method: multipart.method,
  });

  if (!response.ok) {
    throw new GoogleDriveBackupError(
      'request_failed',
      `Không thể tải bản sao lưu lên Google Drive (${response.status}).`
    );
  }
}

async function downloadBackupDocumentAsync(accessToken: string, fileId: string): Promise<string> {
  const response = await fetch(`${GOOGLE_DRIVE_FILES_ENDPOINT}/${fileId}?alt=media`, {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });

  if (!response.ok) {
    throw new GoogleDriveBackupError(
      'request_failed',
      `Không thể tải bản sao lưu từ Google Drive (${response.status}).`
    );
  }

  return response.text();
}

function normalizeRequestError(error: unknown): GoogleDriveBackupError {
  if (error instanceof GoogleDriveBackupError) {
    return error;
  }

  return new GoogleDriveBackupError('request_failed', 'Không thể hoàn tất thao tác Google Drive.');
}

export function hasGoogleDriveBackupConfig(): boolean {
  return getGoogleDriveClientId() != null;
}

export async function backupNotesToGoogleDriveAsync(
  notes: readonly Note[],
  options: BackupAttemptOptions = {}
): Promise<GoogleDriveBackupResult> {
  try {
    await ensureNetworkAsync();
  } catch (error) {
    const normalizedError = normalizeRequestError(error);

    if (normalizedError.code === 'network_unavailable' && options.queueOnOffline !== false) {
      queueGoogleDriveBackupRetry(notes.length);

      return {
        noteCount: notes.length,
        status: 'queued',
      };
    }

    markBackupFailure(normalizedError.message, 'backup', true);
    throw normalizedError;
  }

  try {
    const accessToken = await authenticateWithGoogleDriveAsync();
    await uploadBackupDocumentAsync(accessToken, createBackupDocument(notes));
    markBackupSuccess(notes.length, 'backup');

    return {
      noteCount: notes.length,
      status: 'success',
    };
  } catch (error) {
    const normalizedError = normalizeRequestError(error);
    markBackupFailure(
      normalizedError.message,
      'backup',
      normalizedError.code !== 'config_missing' && normalizedError.code !== 'auth_cancelled'
    );
    throw normalizedError;
  }
}

export async function restoreNotesFromGoogleDriveAsync(): Promise<BackupDocument | null> {
  try {
    await ensureNetworkAsync();
    const accessToken = await authenticateWithGoogleDriveAsync();
    const existingFile = await findExistingBackupAsync(accessToken);

    if (existingFile == null) {
      markBackupInfo('Không tìm thấy bản sao lưu nào', 'restore');

      return null;
    }

    const serializedDocument = await downloadBackupDocumentAsync(accessToken, existingFile.id);

    return parseBackupDocument(serializedDocument);
  } catch (error) {
    const normalizedError = normalizeRequestError(error);
    markBackupFailure(
      normalizedError.message,
      'restore',
      normalizedError.code !== 'config_missing' && normalizedError.code !== 'auth_cancelled'
    );
    throw normalizedError;
  }
}

export async function flushQueuedGoogleDriveBackupAsync(
  notes: readonly Note[]
): Promise<{ attempted: boolean; status: 'idle' | 'queued' | 'success' | 'failed' }> {
  const runtimeState = loadBackupRuntimeState();

  if (runtimeState.pendingRetry?.kind !== 'drive-backup') {
    return {
      attempted: false,
      status: 'idle',
    };
  }

  try {
    await ensureNetworkAsync();
  } catch {
    return {
      attempted: false,
      status: 'queued',
    };
  }

  try {
    clearPendingBackupRetry();
    await backupNotesToGoogleDriveAsync(notes, {
      queueOnOffline: false,
    });

    return {
      attempted: true,
      status: 'success',
    };
  } catch {
    return {
      attempted: true,
      status: 'failed',
    };
  }
}

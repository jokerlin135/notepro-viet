import { storage } from '../storage/mmkv';

export const BACKUP_RUNTIME_STORAGE_KEY = 'backup-runtime';
export const OFFLINE_BACKUP_MESSAGE = 'Không có mạng. Sẽ sao lưu khi có kết nối.';

export type BackupOperation = 'backup' | 'restore';

export interface PendingBackupRetry {
  kind: 'drive-backup';
  noteCount: number;
  queuedAt: number;
}

export type BackupRuntimeBanner =
  | { kind: 'idle' }
  | { kind: 'info'; message: string; operation: BackupOperation; updatedAt: number }
  | { kind: 'queued'; message: string; operation: 'backup'; updatedAt: number; retryable: true }
  | { kind: 'success'; message: string; operation: BackupOperation; updatedAt: number }
  | {
      kind: 'error';
      message: string;
      operation: BackupOperation;
      retryable: boolean;
      updatedAt: number;
    };

export interface BackupRuntimeState {
  banner: BackupRuntimeBanner;
  pendingRetry: PendingBackupRetry | null;
}

export const DEFAULT_BACKUP_RUNTIME_STATE: BackupRuntimeState = {
  banner: { kind: 'idle' },
  pendingRetry: null,
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function parseJSON(raw: string | undefined): unknown {
  if (raw == null) {
    return undefined;
  }

  try {
    return JSON.parse(raw);
  } catch {
    return undefined;
  }
}

function normalizePendingRetry(value: unknown): PendingBackupRetry | null {
  if (!isRecord(value)) {
    return null;
  }

  return value.kind === 'drive-backup' &&
    typeof value.noteCount === 'number' &&
    typeof value.queuedAt === 'number'
    ? {
        kind: 'drive-backup',
        noteCount: value.noteCount,
        queuedAt: value.queuedAt,
      }
    : null;
}

function normalizeBanner(value: unknown): BackupRuntimeBanner {
  if (!isRecord(value) || typeof value.kind !== 'string') {
    return DEFAULT_BACKUP_RUNTIME_STATE.banner;
  }

  if (value.kind === 'idle') {
    return { kind: 'idle' };
  }

  if (
    (value.kind === 'info' ||
      value.kind === 'queued' ||
      value.kind === 'success' ||
      value.kind === 'error') &&
    typeof value.message === 'string' &&
    (value.operation === 'backup' || value.operation === 'restore') &&
    typeof value.updatedAt === 'number'
  ) {
    if (value.kind === 'queued') {
      return {
        kind: 'queued',
        message: value.message,
        operation: 'backup',
        retryable: true,
        updatedAt: value.updatedAt,
      };
    }

    if (value.kind === 'error') {
      return {
        kind: 'error',
        message: value.message,
        operation: value.operation,
        retryable: value.retryable === true,
        updatedAt: value.updatedAt,
      };
    }

    return {
      kind: value.kind,
      message: value.message,
      operation: value.operation,
      updatedAt: value.updatedAt,
    };
  }

  return DEFAULT_BACKUP_RUNTIME_STATE.banner;
}

export function loadBackupRuntimeState(): BackupRuntimeState {
  const parsed = parseJSON(storage.getString(BACKUP_RUNTIME_STORAGE_KEY));

  if (!isRecord(parsed)) {
    return DEFAULT_BACKUP_RUNTIME_STATE;
  }

  return {
    banner: normalizeBanner(parsed.banner),
    pendingRetry: normalizePendingRetry(parsed.pendingRetry),
  };
}

export function saveBackupRuntimeState(state: BackupRuntimeState): BackupRuntimeState {
  storage.set(BACKUP_RUNTIME_STORAGE_KEY, JSON.stringify(state));

  return state;
}

export function setBackupRuntimeBanner(banner: BackupRuntimeBanner): BackupRuntimeState {
  return saveBackupRuntimeState({
    ...loadBackupRuntimeState(),
    banner,
  });
}

export function clearPendingBackupRetry(): BackupRuntimeState {
  return saveBackupRuntimeState({
    ...loadBackupRuntimeState(),
    pendingRetry: null,
  });
}

export function queueGoogleDriveBackupRetry(
  noteCount: number,
  queuedAt: number = Date.now()
): BackupRuntimeState {
  return saveBackupRuntimeState({
    banner: {
      kind: 'queued',
      message: OFFLINE_BACKUP_MESSAGE,
      operation: 'backup',
      retryable: true,
      updatedAt: queuedAt,
    },
    pendingRetry: {
      kind: 'drive-backup',
      noteCount,
      queuedAt,
    },
  });
}

export function markBackupSuccess(
  noteCount: number,
  operation: BackupOperation = 'backup',
  updatedAt: number = Date.now(),
  message?: string
): BackupRuntimeState {
  return saveBackupRuntimeState({
    banner: {
      kind: 'success',
      message:
        message ??
        (operation === 'backup'
          ? `✓ Sao lưu thành công — ${noteCount} ghi chú`
          : `✓ Đã khôi phục ${noteCount} ghi chú`),
      operation,
      updatedAt,
    },
    pendingRetry: operation === 'backup' ? null : loadBackupRuntimeState().pendingRetry,
  });
}

export function markBackupInfo(
  message: string,
  operation: BackupOperation,
  updatedAt: number = Date.now()
): BackupRuntimeState {
  return saveBackupRuntimeState({
    ...loadBackupRuntimeState(),
    banner: {
      kind: 'info',
      message,
      operation,
      updatedAt,
    },
  });
}

export function markBackupFailure(
  message: string,
  operation: BackupOperation,
  retryable: boolean = false,
  updatedAt: number = Date.now()
): BackupRuntimeState {
  return saveBackupRuntimeState({
    ...loadBackupRuntimeState(),
    banner: {
      kind: 'error',
      message,
      operation,
      retryable,
      updatedAt,
    },
  });
}

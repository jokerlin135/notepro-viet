import type { Note, LunarReminder } from '../../types/note';
import { NOTE_SCHEMA_VERSION } from '../../types/note';

export const BACKUP_SCHEMA_VERSION = 1;
export const BACKUP_FILE_NAME = 'colornote-backup.json';

export interface BackupDocument {
  exportedAt: number;
  notes: Note[];
  schemaVersion: number;
}

export interface RestoreConflictMetadata {
  backupNoteCount: number;
  existingNoteCount: number;
  exportedAt: number;
  exportedAtLabel: string;
}

export type PreparedRestore = {
  conflict: RestoreConflictMetadata | null;
  document: BackupDocument;
};

export class BackupValidationError extends Error {
  code: 'invalid_json' | 'invalid_payload' | 'invalid_schema_version';

  constructor(
    code: 'invalid_json' | 'invalid_payload' | 'invalid_schema_version',
    message: string
  ) {
    super(message);
    this.name = 'BackupValidationError';
    this.code = code;
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function isLunarReminder(value: unknown): value is LunarReminder {
  if (!isRecord(value)) {
    return false;
  }

  return (
    typeof value.lunarMonth === 'number' &&
    typeof value.lunarDay === 'number' &&
    typeof value.isLeapMonth === 'boolean' &&
    (value.daysBeforeAlert === 1 || value.daysBeforeAlert === 3 || value.daysBeforeAlert === 7) &&
    typeof value.alertHour === 'number' &&
    value.repeat === 'yearly'
  );
}

function normalizeImportedNote(value: unknown): Note | null {
  if (!isRecord(value)) {
    return null;
  }

  const type = value.type;
  if (type !== 'text' && type !== 'checklist') {
    return null;
  }

  if (
    typeof value.id !== 'string' ||
    typeof value.title !== 'string' ||
    typeof value.body !== 'string' ||
    typeof value.color !== 'string' ||
    typeof value.autoColor !== 'boolean' ||
    typeof value.createdAt !== 'number' ||
    typeof value.updatedAt !== 'number'
  ) {
    return null;
  }

  const reminder = value.reminder;
  const prepDaysBefore = value.prepDaysBefore;

  return {
    id: value.id,
    title: value.title,
    body: value.body,
    type,
    color: value.color,
    autoColor: value.autoColor,
    reminder: isLunarReminder(reminder) ? reminder : undefined,
    prepDaysBefore:
      typeof prepDaysBefore === 'number' || prepDaysBefore === null ? prepDaysBefore : undefined,
    createdAt: value.createdAt,
    updatedAt: value.updatedAt,
    schemaVersion:
      typeof value.schemaVersion === 'number' ? value.schemaVersion : NOTE_SCHEMA_VERSION,
  };
}

function parseBackupInput(input: string | unknown): unknown {
  if (typeof input !== 'string') {
    return input;
  }

  try {
    return JSON.parse(input);
  } catch {
    throw new BackupValidationError('invalid_json', 'Không đọc được file sao lưu JSON.');
  }
}

export function formatBackupDate(timestamp: number): string {
  const date = new Date(timestamp);
  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const year = date.getFullYear();

  return `${day}/${month}/${year}`;
}

export function createBackupDocument(
  notes: readonly Note[],
  exportedAt: number = Date.now()
): BackupDocument {
  return {
    exportedAt,
    notes: notes.map((note) => ({ ...note })),
    schemaVersion: BACKUP_SCHEMA_VERSION,
  };
}

export function serializeBackupDocument(document: BackupDocument): string {
  return JSON.stringify(document, null, 2);
}

export function parseBackupDocument(input: string | unknown): BackupDocument {
  const parsed = parseBackupInput(input);

  if (!isRecord(parsed)) {
    throw new BackupValidationError('invalid_payload', 'Nội dung sao lưu không hợp lệ.');
  }

  if (parsed.schemaVersion !== BACKUP_SCHEMA_VERSION) {
    throw new BackupValidationError(
      'invalid_schema_version',
      'Phiên bản backup không tương thích.'
    );
  }

  if (typeof parsed.exportedAt !== 'number' || !Array.isArray(parsed.notes)) {
    throw new BackupValidationError('invalid_payload', 'Thiếu dữ liệu sao lưu bắt buộc.');
  }

  const notes = parsed.notes
    .map((note) => normalizeImportedNote(note))
    .filter((note): note is Note => note !== null);

  if (notes.length !== parsed.notes.length) {
    throw new BackupValidationError('invalid_payload', 'Có ghi chú không hợp lệ trong bản sao lưu.');
  }

  return {
    exportedAt: parsed.exportedAt,
    notes,
    schemaVersion: parsed.schemaVersion,
  };
}

export function buildRestoreConflictMetadata(
  currentNotes: readonly Note[] | number,
  document: BackupDocument
): RestoreConflictMetadata | null {
  const existingNoteCount = typeof currentNotes === 'number' ? currentNotes : currentNotes.length;

  if (existingNoteCount === 0) {
    return null;
  }

  return {
    backupNoteCount: document.notes.length,
    existingNoteCount,
    exportedAt: document.exportedAt,
    exportedAtLabel: formatBackupDate(document.exportedAt),
  };
}

export function prepareRestore(
  input: string | unknown,
  currentNotes: readonly Note[] | number
): PreparedRestore {
  const document = parseBackupDocument(input);

  return {
    conflict: buildRestoreConflictMetadata(currentNotes, document),
    document,
  };
}

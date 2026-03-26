import type { Note, LunarReminder } from '../types/note';
import { NOTE_SCHEMA_VERSION } from '../types/note';
import type { AppSettings } from '../types/settings';
import { DEFAULT_SETTINGS } from '../types/settings';
import { storage } from './storage/mmkv';

export const NOTES_STORAGE_KEY = 'notes';
export const SETTINGS_STORAGE_KEY = 'settings';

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

function normalizeNote(value: unknown): Note | null {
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

export function loadNotes(): Note[] {
  const parsed = parseJSON(storage.getString(NOTES_STORAGE_KEY));

  if (!Array.isArray(parsed)) {
    return [];
  }

  return parsed
    .map((value) => normalizeNote(value))
    .filter((note): note is Note => note !== null);
}

export function saveNotes(notes: Note[]): void {
  storage.set(NOTES_STORAGE_KEY, JSON.stringify(notes));
}

export function loadSettings(): AppSettings {
  const parsed = parseJSON(storage.getString(SETTINGS_STORAGE_KEY));

  if (!isRecord(parsed)) {
    return DEFAULT_SETTINGS;
  }

  return {
    prepReminderDefaultDays:
      typeof parsed.prepReminderDefaultDays === 'number' || parsed.prepReminderDefaultDays === null
        ? parsed.prepReminderDefaultDays
        : DEFAULT_SETTINGS.prepReminderDefaultDays,
    schemaVersion:
      typeof parsed.schemaVersion === 'number'
        ? parsed.schemaVersion
        : DEFAULT_SETTINGS.schemaVersion,
  };
}

export function saveSettings(settings: AppSettings): void {
  storage.set(SETTINGS_STORAGE_KEY, JSON.stringify(settings));
}

export const NOTE_SCHEMA_VERSION = 1;

export type NoteType = 'text' | 'checklist';

export interface ChecklistItem {
  id: string;
  text: string;
  checked: boolean;
}

export interface LunarReminder {
  lunarMonth: number;
  lunarDay: number;
  isLeapMonth: boolean;
  daysBeforeAlert: 1 | 3 | 7;
  alertHour: number;
  repeat: 'yearly';
}

export interface Note {
  id: string;
  title: string;
  body: string;
  type: NoteType;
  color: string;
  autoColor: boolean;
  reminder?: LunarReminder;
  prepDaysBefore?: number | null;
  createdAt: number;
  updatedAt: number;
  schemaVersion: number;
}

export function createEmptyDraftNote(id: string, now: number): Note {
  return {
    id,
    title: '',
    body: '',
    type: 'text',
    color: '#FAFAFA',
    autoColor: false,
    createdAt: now,
    updatedAt: now,
    schemaVersion: NOTE_SCHEMA_VERSION,
  };
}

import type { Note } from '../types/note';
import { DEFAULT_NOTE_COLOR, REMINDER_NOTE_COLOR } from '../constants/noteColors';

export function applyManualNoteColor(color: string): Pick<Note, 'autoColor' | 'color'> {
  return {
    color,
    autoColor: false,
  };
}

export function applyReminderAutoColor(): Pick<Note, 'autoColor' | 'color'> {
  return {
    color: REMINDER_NOTE_COLOR,
    autoColor: true,
  };
}

export function resetNoteColorAfterReminderRemoval(
  note: Pick<Note, 'autoColor' | 'color'>
): Pick<Note, 'autoColor' | 'color'> {
  if (note.autoColor) {
    return {
      color: DEFAULT_NOTE_COLOR,
      autoColor: false,
    };
  }

  return {
    color: note.color,
    autoColor: false,
  };
}

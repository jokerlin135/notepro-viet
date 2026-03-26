import { create } from 'zustand';

export const REMINDER_SAVE_SNACKBAR_DURATION_MS = 2500;

type ReminderSaveFeedback = {
  message: string;
  noteId: string;
};

type UiFeedbackStoreState = {
  consumeHomeHighlight: () => string | null;
  consumeReminderSnackbar: () => ReminderSaveFeedback | null;
  pendingHomeHighlightNoteId: string | null;
  pendingReminderSnackbar: ReminderSaveFeedback | null;
  publishReminderSavedFeedback: (payload: {
    lunarDay: number;
    lunarMonth: number;
    noteId: string;
  }) => void;
};

function formatReminderSnackbarMessage(lunarDay: number, lunarMonth: number): string {
  return `✓ Nhắc nhở đã đặt — ${String(lunarDay).padStart(2, '0')}/${String(lunarMonth).padStart(2, '0')} Âm mỗi năm`;
}

export const useUiFeedbackStore = create<UiFeedbackStoreState>((set, get) => ({
  consumeHomeHighlight: () => {
    const noteId = get().pendingHomeHighlightNoteId;
    set({ pendingHomeHighlightNoteId: null });

    return noteId;
  },
  consumeReminderSnackbar: () => {
    const snackbar = get().pendingReminderSnackbar;
    set({ pendingReminderSnackbar: null });

    return snackbar;
  },
  pendingHomeHighlightNoteId: null,
  pendingReminderSnackbar: null,
  publishReminderSavedFeedback: ({ lunarDay, lunarMonth, noteId }) => {
    set({
      pendingHomeHighlightNoteId: noteId,
      pendingReminderSnackbar: {
        message: formatReminderSnackbarMessage(lunarDay, lunarMonth),
        noteId,
      },
    });
  },
}));

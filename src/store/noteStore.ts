import { create } from 'zustand';

import { loadNotes, saveNotes } from '../services/noteStorage';
import { createEmptyDraftNote, type Note } from '../types/note';

export const NOTE_AUTOSAVE_DELAY_MS = 500;

type DraftPatch = Partial<
  Pick<Note, 'title' | 'body' | 'type' | 'color' | 'autoColor' | 'reminder' | 'prepDaysBefore'>
>;

export interface NoteStoreState {
  notes: Note[];
  createDraft: () => Note;
  updateDraft: (id: string, patch: DraftPatch) => void;
  flushNote: (id: string) => void;
  discardDraftIfEmpty: (id: string) => void;
  deleteNote: (id: string) => void;
  replaceAllNotes: (notes: Note[]) => void;
}

export function isNoteEmpty(note: Pick<Note, 'title' | 'body' | 'reminder'>): boolean {
  return (
    note.title.trim().length === 0 &&
    note.body.trim().length === 0 &&
    note.reminder == null
  );
}

function createNoteId(): string {
  if (typeof globalThis.crypto?.randomUUID === 'function') {
    return globalThis.crypto.randomUUID();
  }

  return `note-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

export function createNoteStore(initialNotes: Note[] = loadNotes()) {
  const pendingSaves = new Map<string, ReturnType<typeof setTimeout>>();
  const unsavedDraftIds = new Set<string>();

  const clearPendingSaves = () => {
    pendingSaves.forEach((timeout) => clearTimeout(timeout));
    pendingSaves.clear();
  };

  const cancelPendingSave = (id: string) => {
    const timeout = pendingSaves.get(id);

    if (timeout != null) {
      clearTimeout(timeout);
      pendingSaves.delete(id);
    }
  };

  return create<NoteStoreState>((set, get) => {
    const persistNotes = () => {
      saveNotes(get().notes.filter((note) => !unsavedDraftIds.has(note.id)));
    };

    const schedulePersist = (id: string) => {
      cancelPendingSave(id);
      pendingSaves.set(
        id,
        setTimeout(() => {
          pendingSaves.delete(id);
          persistNotes();
        }, NOTE_AUTOSAVE_DELAY_MS)
      );
    };

    return {
      notes: initialNotes,
      createDraft: () => {
        const draft = createEmptyDraftNote(createNoteId(), Date.now());
        unsavedDraftIds.add(draft.id);

        set((state) => ({
          notes: [draft, ...state.notes],
        }));

        return draft;
      },
      updateDraft: (id, patch) => {
        let shouldPersist = false;

        set((state) => ({
          notes: state.notes.map((note) => {
            if (note.id !== id) {
              return note;
            }

            const nextNote: Note = {
              ...note,
              ...patch,
              updatedAt: Date.now(),
            };

            if (unsavedDraftIds.has(id)) {
              if (!isNoteEmpty(nextNote)) {
                unsavedDraftIds.delete(id);
                shouldPersist = true;
              }
            } else {
              shouldPersist = true;
            }

            return nextNote;
          }),
        }));

        if (shouldPersist) {
          schedulePersist(id);
        }
      },
      flushNote: (id) => {
        cancelPendingSave(id);

        const note = get().notes.find((entry) => entry.id === id);
        if (note == null) {
          return;
        }

        if (unsavedDraftIds.has(id)) {
          if (isNoteEmpty(note)) {
            return;
          }

          unsavedDraftIds.delete(id);
        }

        persistNotes();
      },
      discardDraftIfEmpty: (id) => {
        cancelPendingSave(id);

        const note = get().notes.find((entry) => entry.id === id);
        if (note == null || !isNoteEmpty(note)) {
          return;
        }

        unsavedDraftIds.delete(id);

        set((state) => ({
          notes: state.notes.filter((entry) => entry.id !== id),
        }));

        persistNotes();
      },
      deleteNote: (id) => {
        cancelPendingSave(id);
        unsavedDraftIds.delete(id);

        set((state) => ({
          notes: state.notes.filter((note) => note.id !== id),
        }));

        persistNotes();
      },
      replaceAllNotes: (notes) => {
        clearPendingSaves();
        unsavedDraftIds.clear();
        set({
          notes: [...notes],
        });
        saveNotes(notes);
      },
    };
  });
}

export const useNoteStore = createNoteStore();

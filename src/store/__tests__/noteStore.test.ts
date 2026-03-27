import { saveNotes, loadNotes } from '../../services/noteStorage';
import { storage } from '../../services/storage/mmkv';
import { createEmptyDraftNote } from '../../types/note';
import { createNoteStore, NOTE_AUTOSAVE_DELAY_MS } from '../noteStore';

describe('noteStore', () => {
  beforeEach(() => {
    jest.useFakeTimers();
    storage.clearAll();
  });

  afterEach(() => {
    jest.runOnlyPendingTimers();
    jest.useRealTimers();
    storage.clearAll();
  });

  it('persists a draft only after the first non-empty edit', () => {
    const store = createNoteStore();
    const draft = store.getState().createDraft();

    expect(loadNotes()).toEqual([]);

    store.getState().updateDraft(draft.id, {
      body: 'Tưởng nhớ ông bà',
    });

    expect(loadNotes()).toEqual([]);

    jest.advanceTimersByTime(NOTE_AUTOSAVE_DELAY_MS);

    expect(loadNotes()).toHaveLength(1);
    expect(loadNotes()[0]?.body).toBe('Tưởng nhớ ông bà');
  });

  it('loads initial notes from storage', () => {
    const savedNote = {
      ...createEmptyDraftNote('saved-note', 1),
      title: 'Giỗ ba',
      body: 'Nhắc âm lịch',
    };

    saveNotes([savedNote]);

    const store = createNoteStore();

    expect(store.getState().notes).toEqual([savedNote]);
  });

  it('silently deletes an empty draft from memory and storage', () => {
    const store = createNoteStore();
    const draft = store.getState().createDraft();

    store.getState().updateDraft(draft.id, {
      body: 'Có nội dung',
    });
    jest.advanceTimersByTime(NOTE_AUTOSAVE_DELAY_MS);

    store.getState().updateDraft(draft.id, {
      title: '',
      body: '',
    });
    store.getState().discardDraftIfEmpty(draft.id);

    expect(store.getState().notes).toEqual([]);
    expect(loadNotes()).toEqual([]);
  });

  it('persists reminder-only drafts and keeps them when leaving the editor', () => {
    const store = createNoteStore();
    const draft = store.getState().createDraft();

    store.getState().updateDraft(draft.id, {
      prepDaysBefore: 3,
      reminder: {
        alertHour: 7,
        daysBeforeAlert: 3,
        isLeapMonth: false,
        lunarDay: 7,
        lunarMonth: 1,
        repeat: 'yearly',
      },
    });
    jest.advanceTimersByTime(NOTE_AUTOSAVE_DELAY_MS);

    store.getState().discardDraftIfEmpty(draft.id);

    expect(store.getState().notes).toEqual([
      expect.objectContaining({
        id: draft.id,
        reminder: expect.objectContaining({
          lunarDay: 7,
          lunarMonth: 1,
        }),
      }),
    ]);
    expect(loadNotes()).toEqual([
      expect.objectContaining({
        id: draft.id,
        reminder: expect.objectContaining({
          lunarDay: 7,
          lunarMonth: 1,
        }),
      }),
    ]);
  });

  it('replaces all persisted notes during restore and clears unsaved drafts', () => {
    const store = createNoteStore();
    const draft = store.getState().createDraft();

    store.getState().updateDraft(draft.id, {
      body: 'Bản nháp chưa lưu',
    });

    store.getState().replaceAllNotes([
      {
        ...createEmptyDraftNote('restored-note', 10),
        title: 'Giỗ tổ',
        body: 'Khôi phục từ backup',
      },
    ]);

    expect(store.getState().notes).toEqual([
      expect.objectContaining({
        id: 'restored-note',
        title: 'Giỗ tổ',
      }),
    ]);
    expect(loadNotes()).toEqual([
      expect.objectContaining({
        id: 'restored-note',
        title: 'Giỗ tổ',
      }),
    ]);
  });
});

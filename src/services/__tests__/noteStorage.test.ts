import { createEmptyDraftNote, NOTE_SCHEMA_VERSION } from '../../types/note';
import { DEFAULT_SETTINGS } from '../../types/settings';
import {
  loadNotes,
  loadSettings,
  NOTES_STORAGE_KEY,
  saveNotes,
  saveSettings,
} from '../noteStorage';
import { storage } from '../storage/mmkv';

describe('noteStorage', () => {
  beforeEach(() => {
    storage.clearAll();
  });

  it('persists notes with schemaVersion', () => {
    const note = {
      ...createEmptyDraftNote('note-1', 1),
      title: 'Giỗ ông',
      body: 'Nhắc âm lịch',
    };

    saveNotes([note]);

    expect(loadNotes()).toEqual([
      {
        ...note,
        schemaVersion: NOTE_SCHEMA_VERSION,
      },
    ]);
  });

  it('migrates missing schemaVersion to the current version', () => {
    storage.set(
      NOTES_STORAGE_KEY,
      JSON.stringify([
        {
          id: 'note-legacy',
          title: 'Giỗ bà',
          body: 'Tưởng nhớ ông bà',
          type: 'text',
          color: '#FAFAFA',
          autoColor: false,
          createdAt: 1,
          updatedAt: 1,
        },
      ])
    );

    expect(loadNotes()).toEqual([
      {
        id: 'note-legacy',
        title: 'Giỗ bà',
        body: 'Tưởng nhớ ông bà',
        type: 'text',
        color: '#FAFAFA',
        autoColor: false,
        createdAt: 1,
        updatedAt: 1,
        schemaVersion: NOTE_SCHEMA_VERSION,
      },
    ]);
  });

  it('persists and reloads settings', () => {
    const settings = {
      ...DEFAULT_SETTINGS,
      prepReminderDefaultDays: null,
    };

    saveSettings(settings);

    expect(loadSettings()).toEqual(settings);
  });
});

import { Share } from 'react-native';
import * as Sharing from 'expo-sharing';
import { captureRef } from 'react-native-view-shot';

import { buildShareCardPayload, shareReminderCardAsync } from '../share/shareCardService';
import { createEmptyDraftNote, type Note } from '../../types/note';

function createReminderNote(overrides: Partial<Note> = {}): Note {
  return {
    ...createEmptyDraftNote('share-note-1', 1),
    reminder: {
      alertHour: 7,
      daysBeforeAlert: 3,
      isLeapMonth: false,
      lunarDay: 10,
      lunarMonth: 1,
      repeat: 'yearly',
    },
    title: 'Giỗ bà nội',
    updatedAt: 1,
    ...overrides,
  };
}

describe('shareCardService', () => {
  const now = new Date('2026-03-26T08:00:00Z');
  const shareSpy = jest.spyOn(Share, 'share');

  beforeEach(() => {
    shareSpy.mockResolvedValue({ action: 'sharedAction' });
    (captureRef as jest.Mock).mockResolvedValue('file:///mock-share-card.png');
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  afterAll(() => {
    shareSpy.mockRestore();
  });

  it('builds the share card from the next upcoming Gregorian occurrence', () => {
    const payload = buildShareCardPayload(createReminderNote(), now);

    expect(payload).toMatchObject({
      footerLabel: 'NotePro · Nhắc giỗ theo âm lịch',
      lunarLabel: '10 tháng Giêng Âm lịch',
      solarLabel: '15 / 02 / 2027',
      title: 'Giỗ bà nội',
    });
    expect(payload.fallbackMessage).toContain('Ngày 10/01 Âm (15/02/2027 Dương)');
  });

  it('shares the image capture when view-shot succeeds', async () => {
    const result = await shareReminderCardAsync({
      captureTarget: { current: {} },
      note: createReminderNote(),
      now,
    });

    expect(result).toBe('image');
    expect(captureRef).toHaveBeenCalledWith(
      { current: {} },
      expect.objectContaining({
        format: 'png',
        height: 540,
        width: 1080,
      })
    );
    expect(Sharing.isAvailableAsync).toHaveBeenCalledTimes(1);
    expect(Sharing.shareAsync).toHaveBeenCalledWith(
      'file:///mock-share-card.png',
      expect.objectContaining({
        dialogTitle: 'Giỗ bà nội',
        mimeType: 'image/png',
      })
    );
    expect(shareSpy).not.toHaveBeenCalled();
  });

  it('falls back to text share when capture fails', async () => {
    (captureRef as jest.Mock).mockRejectedValueOnce(new Error('capture failed'));

    const result = await shareReminderCardAsync({
      captureTarget: { current: {} },
      note: createReminderNote({
        title: 'Giỗ ông nội',
      }),
      now,
    });

    expect(result).toBe('text');
    expect(shareSpy).toHaveBeenCalledWith({
      message: 'Giỗ ông nội\nNgày 10/01 Âm (15/02/2027 Dương)\nNhắc qua app NotePro',
      title: 'Giỗ ông nội',
    });
  });

  it('falls back to text share when native file sharing is unavailable', async () => {
    (Sharing.isAvailableAsync as jest.Mock).mockResolvedValueOnce(false);

    const result = await shareReminderCardAsync({
      captureTarget: { current: {} },
      note: createReminderNote(),
      now,
    });

    expect(result).toBe('text');
    expect(Sharing.shareAsync).not.toHaveBeenCalled();
    expect(shareSpy).toHaveBeenCalledWith({
      message: 'Giỗ bà nội\nNgày 10/01 Âm (15/02/2027 Dương)\nNhắc qua app NotePro',
      title: 'Giỗ bà nội',
    });
  });
});

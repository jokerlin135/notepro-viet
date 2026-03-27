import { Share } from 'react-native';
import * as Sharing from 'expo-sharing';
import { captureRef } from 'react-native-view-shot';

import type { Note } from '../../types/note';
import { formatSolarDate, type SolarDate } from '../lunar/lunarCalendar';
import { getLunarMonthLabel } from '../lunar/lunarPicker';
import { getNextReminderOccurrence } from '../home/homeFeed';

export const SHARE_CARD_WIDTH = 1080;
export const SHARE_CARD_HEIGHT = 540;

export type ShareCardPayload = {
  fallbackMessage: string;
  footerLabel: string;
  lunarLabel: string;
  solarLabel: string;
  title: string;
};

type ShareReminderCardOptions = {
  captureTarget: Parameters<typeof captureRef>[0] | null | undefined;
  note: Note;
  now?: Date;
};

function getDisplayTitle(note: Pick<Note, 'title'>): string {
  const trimmedTitle = note.title.trim();

  return trimmedTitle.length > 0 ? trimmedTitle : 'Chưa có tiêu đề';
}

function formatNumericLunarReminder(note: Pick<Note, 'reminder'>): string {
  if (note.reminder == null) {
    throw new Error('Share card requires a reminder-enabled note.');
  }

  return `${String(note.reminder.lunarDay).padStart(2, '0')}/${String(note.reminder.lunarMonth).padStart(2, '0')}`;
}

function formatLunarShareLabel(note: Pick<Note, 'reminder'>): string {
  if (note.reminder == null) {
    throw new Error('Share card requires a reminder-enabled note.');
  }

  return `${note.reminder.lunarDay} tháng ${getLunarMonthLabel(note.reminder.lunarMonth)}${
    note.reminder.isLeapMonth ? ' nhuận' : ''
  } Âm lịch`;
}

function formatShareSolarLabel(occurrence: SolarDate): string {
  return `${String(occurrence.day).padStart(2, '0')} / ${String(occurrence.month).padStart(2, '0')} / ${occurrence.year}`;
}

export function buildShareCardPayload(note: Note, now: Date = new Date()): ShareCardPayload {
  if (note.reminder == null) {
    throw new Error('Share card requires a reminder-enabled note.');
  }

  const nextOccurrence = getNextReminderOccurrence(note.reminder, now);
  const title = getDisplayTitle(note);

  return {
    fallbackMessage: `${title}\nNgày ${formatNumericLunarReminder(note)} Âm (${formatSolarDate(nextOccurrence)} Dương)\nNhắc qua app NotePro`,
    footerLabel: 'NotePro · Nhắc giỗ theo âm lịch',
    lunarLabel: formatLunarShareLabel(note),
    solarLabel: formatShareSolarLabel(nextOccurrence),
    title,
  };
}

export async function shareReminderCardAsync({
  captureTarget,
  note,
  now = new Date(),
}: ShareReminderCardOptions): Promise<'image' | 'text'> {
  const payload = buildShareCardPayload(note, now);

  try {
    if (captureTarget == null) {
      throw new Error('Missing share card capture target.');
    }

    const uri = await captureRef(captureTarget, {
      fileName: 'notepro-share-card',
      format: 'png',
      height: SHARE_CARD_HEIGHT,
      quality: 1,
      result: 'tmpfile',
      width: SHARE_CARD_WIDTH,
    });

    if (!(await Sharing.isAvailableAsync())) {
      throw new Error('Native file sharing is unavailable.');
    }

    await Sharing.shareAsync(uri, {
      dialogTitle: payload.title,
      mimeType: 'image/png',
      UTI: 'public.png',
    });

    return 'image';
  } catch {
    await Share.share({
      message: payload.fallbackMessage,
      title: payload.title,
    });

    return 'text';
  }
}

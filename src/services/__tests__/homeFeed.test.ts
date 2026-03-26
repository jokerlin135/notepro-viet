import { buildHomeFeedProjection, getNextReminderOccurrence } from '../home/homeFeed';
import { createEmptyDraftNote, type Note } from '../../types/note';

function createNote(overrides: Partial<Note> & Pick<Note, 'id' | 'updatedAt'>): Note {
  return {
    ...createEmptyDraftNote(overrides.id, overrides.updatedAt),
    ...overrides,
  };
}

describe('homeFeed', () => {
  const now = new Date('2026-03-26T08:00:00Z');

  it('sorts reminder notes by next upcoming occurrence before plain notes', () => {
    const reminderSoon = createNote({
      id: 'reminder-soon',
      reminder: {
        alertHour: 7,
        daysBeforeAlert: 3,
        isLeapMonth: false,
        lunarDay: 29,
        lunarMonth: 2,
        repeat: 'yearly',
      },
      title: 'Giỗ ông nội',
      updatedAt: 3,
    });
    const reminderNextYear = createNote({
      id: 'reminder-next-year',
      reminder: {
        alertHour: 7,
        daysBeforeAlert: 3,
        isLeapMonth: false,
        lunarDay: 10,
        lunarMonth: 1,
        repeat: 'yearly',
      },
      title: 'Giỗ bà nội',
      updatedAt: 2,
    });
    const plainNote = createNote({
      body: 'Mua hoa và trái cây',
      id: 'plain-note',
      title: 'Việc cần làm',
      updatedAt: 100,
    });

    const projection = buildHomeFeedProjection([plainNote, reminderNextYear, reminderSoon], now);

    expect(projection.items.map((item) => item.note.id)).toEqual([
      'reminder-soon',
      'reminder-next-year',
      'plain-note',
    ]);
    expect(projection.items[0]?.countdownLabel).toBe('21 ngày nữa');
    expect(projection.items[2]?.countdownLabel).toBeNull();
  });

  it('builds the locked lunar header copy from today and the nearest reminder', () => {
    const note = createNote({
      id: 'reminder-note',
      reminder: {
        alertHour: 7,
        daysBeforeAlert: 3,
        isLeapMonth: false,
        lunarDay: 29,
        lunarMonth: 2,
        repeat: 'yearly',
      },
      title: 'Giỗ ông nội',
      updatedAt: 1,
    });

    const projection = buildHomeFeedProjection([note], now);

    expect(projection.header).toMatchObject({
      kind: 'upcoming',
      text: 'Hôm nay: 8 tháng 2 Âm · Giỗ ông nội còn 21 ngày',
      todayLunarLabel: '8 tháng 2 Âm',
    });
  });

  it('returns the fallback header when there are no reminder notes', () => {
    const plainNote = createNote({
      id: 'plain-note',
      title: 'Ghi chú thường',
      updatedAt: 1,
    });

    const projection = buildHomeFeedProjection([plainNote], now);

    expect(projection.header).toEqual({
      kind: 'empty',
      text: 'Không có ngày giỗ sắp tới',
      todayLunarLabel: '8 tháng 2 Âm',
    });
  });

  it('resolves the next year occurrence when the current year date has already passed', () => {
    const occurrence = getNextReminderOccurrence(
      {
        alertHour: 7,
        isLeapMonth: false,
        lunarDay: 10,
        lunarMonth: 1,
      },
      now
    );

    expect(occurrence).toEqual({
      day: 15,
      month: 2,
      year: 2027,
    });
  });
});

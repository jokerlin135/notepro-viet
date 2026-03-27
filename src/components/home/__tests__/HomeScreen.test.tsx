import { fireEvent, render } from '@testing-library/react-native';

import { HomeScreen } from '../HomeScreen';
import { serializeChecklistItems } from '../../../services/noteTransforms';
import { createEmptyDraftNote } from '../../../types/note';

describe('HomeScreen', () => {
  it('renders the empty state CTA when there are no notes', () => {
    const onCreateNote = jest.fn();

    const { getByText } = render(
      <HomeScreen
        header={{
          kind: 'empty',
          text: 'Không có ngày giỗ sắp tới',
          todayLunarLabel: '8 tháng 2 Âm',
        }}
        menuVisible={false}
        notes={[]}
        onCreateNote={onCreateNote}
        onOpenSettings={jest.fn()}
        onOpenNote={jest.fn()}
        onRequestDelete={jest.fn()}
        onToggleMenu={jest.fn()}
      />
    );

    expect(getByText('NotePro')).toBeTruthy();
    expect(getByText('Chưa có ghi chú nào')).toBeTruthy();
    fireEvent.press(getByText('Tạo ghi chú giỗ'));
    expect(onCreateNote).toHaveBeenCalledTimes(1);
  });

  it('renders reminder countdowns without leaking checklist JSON', () => {
    const note = {
      ...createEmptyDraftNote('note-1', 1),
      title: 'Giỗ ông nội',
      type: 'checklist' as const,
      color: '#FFF59D',
      body: serializeChecklistItems([
        { id: '1', text: 'Mua nhang', checked: false },
        { id: '2', text: 'Chuẩn bị trái cây', checked: true },
      ]),
    };

    const { getByText, queryByText } = render(
      <HomeScreen
        header={{
          kind: 'upcoming',
          daysUntilNext: 21,
          noteTitle: 'Giỗ ông nội',
          text: 'Hôm nay: 8 tháng 2 Âm · Giỗ ông nội còn 21 ngày',
          todayLunarLabel: '8 tháng 2 Âm',
        }}
        highlightedNoteId="note-1"
        menuVisible={true}
        notes={[
          {
            countdownLabel: '21 ngày nữa',
            daysUntilNext: 21,
            isReminder: true,
            nextOccurrence: {
              day: 16,
              month: 4,
              year: 2026,
            },
            note,
          },
        ]}
        onCreateNote={jest.fn()}
        onOpenSettings={jest.fn()}
        onOpenNote={jest.fn()}
        onRequestDelete={jest.fn()}
        onToggleMenu={jest.fn()}
      />
    );

    expect(getByText('Hôm nay: 8 tháng 2 Âm · Giỗ ông nội còn 21 ngày')).toBeTruthy();
    expect(getByText('Giỗ ông nội')).toBeTruthy();
    expect(getByText('☐ Mua nhang\n☐ Chuẩn bị trái cây')).toBeTruthy();
    expect(getByText('21 ngày nữa')).toBeTruthy();
    expect(getByText('Cài đặt & Sao lưu')).toBeTruthy();
    expect(queryByText(note.body)).toBeNull();
  });

  it('renders the fallback header for plain notes without a countdown chip', () => {
    const note = {
      ...createEmptyDraftNote('note-2', 2),
      title: 'Việc cần làm',
      body: 'Mua nhang và trái cây',
    };

    const { getByText, queryByTestId } = render(
      <HomeScreen
        header={{
          kind: 'empty',
          text: 'Không có ngày giỗ sắp tới',
          todayLunarLabel: '8 tháng 2 Âm',
        }}
        menuVisible={false}
        notes={[
          {
            countdownLabel: null,
            daysUntilNext: null,
            isReminder: false,
            nextOccurrence: null,
            note,
          },
        ]}
        onCreateNote={jest.fn()}
        onOpenSettings={jest.fn()}
        onOpenNote={jest.fn()}
        onRequestDelete={jest.fn()}
        onToggleMenu={jest.fn()}
      />
    );

    expect(getByText('Không có ngày giỗ sắp tới')).toBeTruthy();
    expect(queryByTestId('countdown-chip-note-2')).toBeNull();
  });

  it('marks the highlighted note for the one-shot animation seam', () => {
    const note = {
      ...createEmptyDraftNote('note-highlight', 3),
      title: 'Giỗ cụ',
      reminder: {
        alertHour: 7,
        daysBeforeAlert: 3 as const,
        isLeapMonth: false,
        lunarDay: 20,
        lunarMonth: 2,
        repeat: 'yearly' as const,
      },
    };

    const { getByTestId } = render(
      <HomeScreen
        header={{
          kind: 'upcoming',
          daysUntilNext: 5,
          noteTitle: 'Giỗ cụ',
          text: 'Hôm nay: 8 tháng 2 Âm · Giỗ cụ còn 5 ngày',
          todayLunarLabel: '8 tháng 2 Âm',
        }}
        highlightedNoteId="note-highlight"
        menuVisible={false}
        notes={[
          {
            countdownLabel: '5 ngày nữa',
            daysUntilNext: 5,
            isReminder: true,
            nextOccurrence: {
              day: 31,
              month: 3,
              year: 2026,
            },
            note,
          },
        ]}
        onCreateNote={jest.fn()}
        onOpenSettings={jest.fn()}
        onOpenNote={jest.fn()}
        onRequestDelete={jest.fn()}
        onToggleMenu={jest.fn()}
      />
    );

    expect(getByTestId('note-card-note-highlight').props.accessibilityState).toEqual({
      selected: true,
    });
  });

  it('routes the overflow settings entry through the provided callback', () => {
    const onOpenSettings = jest.fn();

    const { getByTestId } = render(
      <HomeScreen
        header={{
          kind: 'empty',
          text: 'Không có ngày giỗ sắp tới',
          todayLunarLabel: '8 tháng 2 Âm',
        }}
        menuVisible={true}
        notes={[]}
        onCreateNote={jest.fn()}
        onOpenSettings={onOpenSettings}
        onOpenNote={jest.fn()}
        onRequestDelete={jest.fn()}
        onToggleMenu={jest.fn()}
      />
    );

    fireEvent.press(getByTestId('open-settings-menu-item'));

    expect(onOpenSettings).toHaveBeenCalledTimes(1);
  });
});

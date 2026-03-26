import { fireEvent, render } from '@testing-library/react-native';

import { HomeScreen } from '../HomeScreen';
import { serializeChecklistItems } from '../../../services/noteTransforms';
import { createEmptyDraftNote } from '../../../types/note';

describe('HomeScreen', () => {
  it('renders the empty state CTA when there are no notes', () => {
    const onCreateNote = jest.fn();

    const { getByText } = render(
      <HomeScreen
        menuVisible={false}
        notes={[]}
        onCreateNote={onCreateNote}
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

  it('renders note previews without leaking checklist JSON', () => {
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
        menuVisible={true}
        notes={[note]}
        onCreateNote={jest.fn()}
        onOpenNote={jest.fn()}
        onRequestDelete={jest.fn()}
        onToggleMenu={jest.fn()}
      />
    );

    expect(getByText('Giỗ ông nội')).toBeTruthy();
    expect(getByText('☐ Mua nhang\n☐ Chuẩn bị trái cây')).toBeTruthy();
    expect(getByText('Cài đặt & Sao lưu')).toBeTruthy();
    expect(queryByText(note.body)).toBeNull();
  });
});

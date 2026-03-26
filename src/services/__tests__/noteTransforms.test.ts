import {
  checklistItemsToText,
  createBlankChecklistItem,
  getNotePreview,
  parseChecklistItems,
  serializeChecklistItems,
  textToChecklistItems,
} from '../noteTransforms';

describe('noteTransforms', () => {
  it('creates one blank checklist item from empty text', () => {
    const items = textToChecklistItems('');

    expect(items).toHaveLength(1);
    expect(items[0]).toMatchObject({
      text: '',
      checked: false,
    });
  });

  it('splits text note lines into unchecked checklist items', () => {
    const items = textToChecklistItems('Mua nhang\n\nChuẩn bị trái cây');

    expect(items).toHaveLength(2);
    expect(items.map((item) => item.text)).toEqual(['Mua nhang', 'Chuẩn bị trái cây']);
    expect(items.every((item) => item.checked === false)).toBe(true);
  });

  it('joins checklist items back into plain text', () => {
    const text = checklistItemsToText([
      { id: '1', text: 'Giỗ ông', checked: false },
      { id: '2', text: '  ', checked: true },
      { id: '3', text: 'Mời họ hàng', checked: true },
    ]);

    expect(text).toBe('Giỗ ông\nMời họ hàng');
  });

  it('parses serialized checklist JSON safely', () => {
    const body = serializeChecklistItems([
      { id: '1', text: 'Mua hoa', checked: false },
      { id: '2', text: 'Nấu chè', checked: true },
    ]);

    expect(parseChecklistItems(body)).toEqual([
      { id: '1', text: 'Mua hoa', checked: false },
      { id: '2', text: 'Nấu chè', checked: true },
    ]);
  });

  it('returns an empty array for invalid checklist JSON', () => {
    expect(parseChecklistItems('{invalid json')).toEqual([]);
  });

  it('builds a human-readable preview for checklist notes', () => {
    const preview = getNotePreview({
      type: 'checklist',
      body: serializeChecklistItems([
        { id: '1', text: 'Đặt hoa', checked: false },
        { id: '2', text: 'Chuẩn bị nhang', checked: false },
      ]),
    });

    expect(preview).toContain('☐ Đặt hoa');
    expect(preview).toContain('☐ Chuẩn bị nhang');
  });

  it('returns a placeholder preview for empty notes', () => {
    expect(
      getNotePreview({
        type: 'text',
        body: '',
      })
    ).toBe('Chạm để thêm nội dung');
  });

  it('keeps blank checklist items constructible for editor fallbacks', () => {
    expect(createBlankChecklistItem()).toMatchObject({
      text: '',
      checked: false,
    });
  });
});

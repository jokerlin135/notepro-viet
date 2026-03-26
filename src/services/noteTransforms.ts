import type { ChecklistItem, Note } from '../types/note';

function isChecklistItem(value: unknown): value is ChecklistItem {
  if (typeof value !== 'object' || value == null) {
    return false;
  }

  const candidate = value as Partial<ChecklistItem>;

  return (
    typeof candidate.id === 'string' &&
    typeof candidate.text === 'string' &&
    typeof candidate.checked === 'boolean'
  );
}

function createChecklistItemId(index = 0): string {
  if (typeof globalThis.crypto?.randomUUID === 'function') {
    return globalThis.crypto.randomUUID();
  }

  return `checklist-${Date.now()}-${index}-${Math.random().toString(36).slice(2, 8)}`;
}

export function createBlankChecklistItem(index = 0): ChecklistItem {
  return {
    id: createChecklistItemId(index),
    text: '',
    checked: false,
  };
}

export function parseChecklistItems(body: string): ChecklistItem[] {
  if (body.trim().length === 0) {
    return [];
  }

  try {
    const parsed = JSON.parse(body);

    if (!Array.isArray(parsed)) {
      return [];
    }

    return parsed.filter(isChecklistItem);
  } catch {
    return [];
  }
}

export function serializeChecklistItems(items: ChecklistItem[]): string {
  return JSON.stringify(items);
}

export function textToChecklistItems(text: string): ChecklistItem[] {
  const lines = text
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line.length > 0);

  if (lines.length === 0) {
    return [createBlankChecklistItem()];
  }

  return lines.map((line, index) => ({
    id: createChecklistItemId(index),
    text: line,
    checked: false,
  }));
}

export function checklistItemsToText(items: ChecklistItem[]): string {
  return items
    .map((item) => item.text.trim())
    .filter((item) => item.length > 0)
    .join('\n');
}

export function getChecklistItemsForEditor(body: string): ChecklistItem[] {
  const items = parseChecklistItems(body);

  return items.length > 0 ? items : [createBlankChecklistItem()];
}

export function getNotePreview(note: Pick<Note, 'body' | 'type'>): string {
  if (note.type === 'checklist') {
    const items = parseChecklistItems(note.body)
      .map((item) => item.text.trim())
      .filter((item) => item.length > 0);

    if (items.length === 0) {
      return 'Danh sách trống';
    }

    return items
      .slice(0, 3)
      .map((item) => `☐ ${item}`)
      .join('\n');
  }

  const content = note.body.trim();

  return content.length > 0 ? content : 'Chạm để thêm nội dung';
}

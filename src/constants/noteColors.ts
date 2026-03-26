export const DEFAULT_NOTE_COLOR = '#FAFAFA';
export const REMINDER_NOTE_COLOR = '#E53935';

export const NOTE_COLORS = [
  { label: 'Trắng', value: '#FAFAFA' },
  { label: 'Kem', value: '#FFF3E0' },
  { label: 'Vàng', value: '#FFF59D' },
  { label: 'Mật ong', value: '#FFE082' },
  { label: 'Cam đào', value: '#FFCC80' },
  { label: 'San hô', value: '#FFAB91' },
  { label: 'Đỏ giỗ', value: '#E53935' },
  { label: 'Hồng', value: '#F8BBD0' },
  { label: 'Xanh lá', value: '#C5E1A5' },
  { label: 'Xanh dương', value: '#BBDEFB' },
] as const;

export type NoteColorOption = (typeof NOTE_COLORS)[number];

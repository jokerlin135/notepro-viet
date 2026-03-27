import { ReminderTimingSelector } from '../reminder/ReminderTimingSelector';

type PrepReminderDefaultSelectorProps = {
  onSelect: (value: number | null) => void;
  selectedValue: number | null;
};

const PREP_DEFAULT_OPTIONS = [
  { label: '1', value: 1 },
  { label: '2', value: 2 },
  { label: '3', value: 3 },
  { label: '5', value: 5 },
  { label: '7', value: 7 },
  { label: 'Tắt', value: null },
] as const;

export function PrepReminderDefaultSelector({
  onSelect,
  selectedValue,
}: PrepReminderDefaultSelectorProps) {
  return (
    <ReminderTimingSelector
      helperText="Áp dụng mặc định khi bạn tạo ngày giỗ mới. Có thể đổi riêng trong từng ghi chú."
      onSelect={onSelect}
      options={[...PREP_DEFAULT_OPTIONS]}
      selectedValue={selectedValue}
      testIDPrefix="settings-prep-default"
      title="Nhắc chuẩn bị mặc định"
    />
  );
}

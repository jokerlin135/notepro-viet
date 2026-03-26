import { StyleSheet, TextInput } from 'react-native';

import { colors, fontFamily, spacing } from '../../constants';

type TextNoteBodyProps = {
  value: string;
  onChangeText: (text: string) => void;
};

export function TextNoteBody({ value, onChangeText }: TextNoteBodyProps) {
  return (
    <TextInput
      multiline={true}
      onChangeText={onChangeText}
      placeholder="Viết nội dung ghi chú"
      placeholderTextColor={colors.textDisabled}
      style={styles.input}
      testID="text-note-body-input"
      textAlignVertical="top"
      value={value}
    />
  );
}

const styles = StyleSheet.create({
  input: {
    minHeight: 220,
    borderRadius: 16,
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.lg,
    color: colors.textPrimary,
    fontFamily: fontFamily.regular,
    fontSize: 14,
    lineHeight: 22,
    shadowColor: '#2F1A05',
    shadowOpacity: 0.04,
    shadowRadius: 8,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    elevation: 1,
  },
});

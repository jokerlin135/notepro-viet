import { Pressable, StyleSheet, TextInput, View } from 'react-native';

import { colors, fontFamily, spacing } from '../../constants';
import type { ChecklistItem } from '../../types/note';
import { AppText } from '../ui/AppText';

type ChecklistNoteBodyProps = {
  items: ChecklistItem[];
  onAddItem: () => void;
  onChangeItemText: (id: string, text: string) => void;
  onToggleItem: (id: string) => void;
};

export function ChecklistNoteBody({
  items,
  onAddItem,
  onChangeItemText,
  onToggleItem,
}: ChecklistNoteBodyProps) {
  return (
    <View style={styles.container}>
      {items.map((item, index) => (
        <View key={item.id} style={styles.row}>
          <Pressable
            onPress={() => onToggleItem(item.id)}
            style={[styles.checkbox, item.checked ? styles.checkboxChecked : undefined]}
            testID={`checklist-toggle-${index}`}
          >
            <AppText
              color={item.checked ? colors.surface : colors.brandOrange}
              style={styles.checkboxLabel}
              variant="helperText"
            >
              {item.checked ? '✓' : ''}
            </AppText>
          </Pressable>
          <TextInput
            onChangeText={(text) => onChangeItemText(item.id, text)}
            placeholder={`Mục ${index + 1}`}
            placeholderTextColor={colors.textDisabled}
            style={[styles.input, item.checked ? styles.inputChecked : undefined]}
            testID={`checklist-item-input-${index}`}
            value={item.text}
          />
        </View>
      ))}

      <Pressable onPress={onAddItem} style={styles.addButton} testID="add-checklist-item-button">
        <AppText color={colors.brandOrange} variant="noteTitle">
          + Thêm mục
        </AppText>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: spacing.md,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    borderRadius: 16,
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    shadowColor: '#2F1A05',
    shadowOpacity: 0.04,
    shadowRadius: 8,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    elevation: 1,
  },
  checkbox: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: colors.brandOrange,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.surface,
  },
  checkboxChecked: {
    backgroundColor: colors.brandOrange,
  },
  checkboxLabel: {
    lineHeight: 14,
  },
  input: {
    flex: 1,
    minHeight: 28,
    color: colors.textPrimary,
    fontFamily: fontFamily.regular,
    fontSize: 14,
    lineHeight: 22,
    paddingVertical: 0,
  },
  inputChecked: {
    color: colors.textSecondary,
    textDecorationLine: 'line-through',
  },
  addButton: {
    minHeight: 44,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#FFD7B5',
    borderStyle: 'dashed',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    backgroundColor: colors.surfaceVariant,
  },
});

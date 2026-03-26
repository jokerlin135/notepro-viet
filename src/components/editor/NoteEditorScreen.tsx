import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, TextInput, View } from 'react-native';

import { colors, fontFamily, spacing } from '../../constants';
import { useNoteStore } from '../../store/noteStore';
import type { ChecklistItem, NoteType } from '../../types/note';
import {
  createBlankChecklistItem,
  checklistItemsToText,
  getChecklistItemsForEditor,
  parseChecklistItems,
  serializeChecklistItems,
  textToChecklistItems,
} from '../../services/noteTransforms';
import { AppScreen } from '../ui/AppScreen';
import { AppText } from '../ui/AppText';
import { Snackbar } from '../ui/Snackbar';
import { NotificationPermissionBanner } from './NotificationPermissionBanner';
import { ChecklistNoteBody } from './ChecklistNoteBody';
import { ReminderSummaryCard } from '../reminder/ReminderSummaryCard';
import { TextNoteBody } from './TextNoteBody';

type NoteEditorScreenProps = {
  noteId: string;
  onBack: () => void;
  onOpenColorPicker: () => void;
  onOpenNotificationSettings?: () => void;
  onOpenReminder: () => void;
  onRequestDelete: () => void;
  onShareReminder?: () => void;
  shareBusy?: boolean;
  showNotificationPermissionBanner?: boolean;
  snackbarMessage?: string | null;
};

export function NoteEditorScreen({
  noteId,
  onBack,
  onOpenColorPicker,
  onOpenNotificationSettings,
  onOpenReminder,
  onRequestDelete,
  onShareReminder,
  shareBusy = false,
  showNotificationPermissionBanner = false,
  snackbarMessage = null,
}: NoteEditorScreenProps) {
  const note = useNoteStore((state) => state.notes.find((entry) => entry.id === noteId));
  const updateDraft = useNoteStore((state) => state.updateDraft);

  if (note == null) {
    return null;
  }

  const checklistItems =
    note.type === 'checklist' ? getChecklistItemsForEditor(note.body) : parseChecklistItems(note.body);

  const updateChecklist = (items: ChecklistItem[]) => {
    updateDraft(noteId, {
      body: serializeChecklistItems(items),
    });
  };

  const switchType = (nextType: NoteType) => {
    if (nextType === note.type) {
      return;
    }

    if (nextType === 'checklist') {
      updateDraft(noteId, {
        type: 'checklist',
        body: serializeChecklistItems(textToChecklistItems(note.body)),
      });
      return;
    }

    updateDraft(noteId, {
      type: 'text',
      body: checklistItemsToText(parseChecklistItems(note.body)),
    });
  };

  return (
    <AppScreen style={styles.screen}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.flex}
      >
        <View style={styles.header}>
          <Pressable onPress={onBack} style={styles.headerButton} testID="editor-back-button">
            <AppText color={colors.brandOrange} variant="noteTitle">
              Quay lại
            </AppText>
          </Pressable>
          <AppText style={styles.headerTitle} variant="appBarTitle">
            Ghi chú
          </AppText>
          <View style={styles.headerSpacer} />
        </View>

        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          <TextInput
            onChangeText={(title) => updateDraft(noteId, { title })}
            placeholder="Tiêu đề"
            placeholderTextColor={colors.textDisabled}
            style={styles.titleInput}
            testID="note-title-input"
            value={note.title}
          />

          <View style={styles.toggleRow}>
            <Pressable
              onPress={() => switchType('text')}
              style={[styles.toggleButton, note.type === 'text' ? styles.toggleButtonActive : undefined]}
              testID="note-type-text-button"
            >
              <AppText
                color={note.type === 'text' ? colors.surface : colors.textSecondary}
                variant="noteTitle"
              >
                Văn bản
              </AppText>
            </Pressable>
            <Pressable
              onPress={() => switchType('checklist')}
              style={[
                styles.toggleButton,
                note.type === 'checklist' ? styles.toggleButtonActive : undefined,
              ]}
              testID="note-type-checklist-button"
            >
              <AppText
                color={note.type === 'checklist' ? colors.surface : colors.textSecondary}
                variant="noteTitle"
              >
                Danh sách
              </AppText>
            </Pressable>
          </View>

          {note.type === 'checklist' ? (
            <ChecklistNoteBody
              items={checklistItems}
              onAddItem={() => updateChecklist([...checklistItems, createBlankChecklistItem(checklistItems.length)])}
              onChangeItemText={(id, text) =>
                updateChecklist(
                  checklistItems.map((item) => (item.id === id ? { ...item, text } : item))
                )
              }
              onToggleItem={(id) =>
                updateChecklist(
                  checklistItems.map((item) =>
                    item.id === id ? { ...item, checked: !item.checked } : item
                  )
                )
              }
            />
          ) : (
            <TextNoteBody
              onChangeText={(body) => updateDraft(noteId, { body })}
              value={note.body}
            />
          )}

          {note.reminder != null ? (
            <ReminderSummaryCard prepDaysBefore={note.prepDaysBefore} reminder={note.reminder} />
          ) : null}
          {showNotificationPermissionBanner && onOpenNotificationSettings != null ? (
            <NotificationPermissionBanner onPress={onOpenNotificationSettings} />
          ) : null}
        </ScrollView>

        <View style={styles.actionRow}>
          <Pressable onPress={onOpenReminder} style={styles.actionButton} testID="open-reminder-button">
            <AppText
              color={note.reminder != null ? colors.brandRedDark : colors.textPrimary}
              variant="helperText"
            >
              {note.reminder != null ? 'Sửa ngày giỗ' : 'Ngày giỗ'}
            </AppText>
          </Pressable>
          {note.reminder != null && onShareReminder != null ? (
            <Pressable
              disabled={shareBusy}
              onPress={onShareReminder}
              style={styles.actionButton}
              testID="share-note-button"
            >
              <AppText color={colors.brandRedDark} variant="helperText">
                {shareBusy ? 'Đang chia' : 'Chia sẻ'}
              </AppText>
            </Pressable>
          ) : null}
          <Pressable onPress={onOpenColorPicker} style={styles.actionButton} testID="open-color-picker-button">
            <View style={[styles.colorSwatch, { backgroundColor: note.color }]} />
            <AppText variant="helperText">Màu</AppText>
          </Pressable>
          <Pressable onPress={onRequestDelete} style={styles.actionButton} testID="open-delete-dialog-button">
            <AppText color={colors.error} variant="helperText">
              Xóa
            </AppText>
          </Pressable>
        </View>
      </KeyboardAvoidingView>
      <Snackbar message={snackbarMessage} />
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  screen: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.lg,
  },
  flex: {
    flex: 1,
  },
  header: {
    minHeight: 52,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.lg,
  },
  headerButton: {
    minWidth: 84,
    minHeight: 44,
    justifyContent: 'center',
  },
  headerTitle: {
    textAlign: 'center',
  },
  headerSpacer: {
    width: 84,
  },
  content: {
    gap: spacing.lg,
    paddingBottom: spacing.xxl,
  },
  titleInput: {
    minHeight: 56,
    borderRadius: 18,
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    color: colors.textPrimary,
    fontFamily: fontFamily.bold,
    fontSize: 18,
    lineHeight: 26,
    shadowColor: '#2F1A05',
    shadowOpacity: 0.04,
    shadowRadius: 8,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    elevation: 1,
  },
  toggleRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    borderRadius: 16,
    backgroundColor: colors.surfaceVariant,
    padding: spacing.xs,
  },
  toggleButton: {
    flex: 1,
    minHeight: 44,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  toggleButtonActive: {
    backgroundColor: colors.brandOrange,
  },
  actionRow: {
    flexDirection: 'row',
    gap: spacing.md,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: 'rgba(0,0,0,0.1)',
    paddingTop: spacing.md,
  },
  actionButton: {
    flex: 1,
    minHeight: 44,
    borderRadius: 14,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: spacing.sm,
  },
  colorSwatch: {
    width: 18,
    height: 18,
    borderRadius: 9,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.12)',
  },
});

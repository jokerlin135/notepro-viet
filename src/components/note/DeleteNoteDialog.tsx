import { Modal, Pressable, StyleSheet, View } from 'react-native';

import { colors, spacing } from '../../constants';
import { AppText } from '../ui/AppText';

type DeleteNoteDialogProps = {
  noteTitle?: string;
  onCancel: () => void;
  onConfirm: () => void;
  visible: boolean;
};

export function DeleteNoteDialog({
  noteTitle,
  onCancel,
  onConfirm,
  visible,
}: DeleteNoteDialogProps) {
  return (
    <Modal animationType="fade" onRequestClose={onCancel} transparent={true} visible={visible}>
      <View style={styles.backdrop}>
        <View style={styles.dialog}>
          <AppText style={styles.title} variant="appBarTitle">
            Xóa ghi chú này?
          </AppText>
          <AppText color={colors.textSecondary} style={styles.body} variant="noteBody">
            {noteTitle?.trim()
              ? `Ghi chú "${noteTitle}" sẽ bị xóa vĩnh viễn.`
              : 'Ghi chú này sẽ bị xóa vĩnh viễn.'}
          </AppText>

          <View style={styles.actions}>
            <Pressable onPress={onCancel} style={styles.secondaryButton} testID="cancel-delete-button">
              <AppText variant="noteTitle">Hủy</AppText>
            </Pressable>
            <Pressable onPress={onConfirm} style={styles.primaryButton} testID="confirm-delete-button">
              <AppText color={colors.surface} variant="noteTitle">
                Xóa
              </AppText>
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(33,33,33,0.32)',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.xxl,
  },
  dialog: {
    width: '100%',
    maxWidth: 360,
    borderRadius: 20,
    backgroundColor: colors.surface,
    padding: spacing.xxl,
    gap: spacing.md,
  },
  title: {
    textAlign: 'center',
  },
  body: {
    textAlign: 'center',
  },
  actions: {
    flexDirection: 'row',
    gap: spacing.md,
    marginTop: spacing.sm,
  },
  secondaryButton: {
    flex: 1,
    minHeight: 48,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.surface,
  },
  primaryButton: {
    flex: 1,
    minHeight: 48,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.error,
  },
});

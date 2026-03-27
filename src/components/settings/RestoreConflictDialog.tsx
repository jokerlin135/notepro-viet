import { Modal, Pressable, StyleSheet, View } from 'react-native';

import { colors, spacing } from '../../constants';
import type { RestoreConflictMetadata } from '../../services/backup/backupService';
import { AppText } from '../ui/AppText';

type RestoreConflictDialogProps = {
  conflict: (RestoreConflictMetadata & { sourceLabel: string }) | null;
  onCancel: () => void;
  onConfirm: () => void;
};

export function RestoreConflictDialog({
  conflict,
  onCancel,
  onConfirm,
}: RestoreConflictDialogProps) {
  return (
    <Modal
      animationType="fade"
      onRequestClose={onCancel}
      transparent={true}
      visible={conflict != null}
    >
      <View style={styles.backdrop}>
        <View style={styles.dialog}>
          <AppText style={styles.title} variant="appBarTitle">
            {conflict == null
              ? 'Ghi đè ghi chú?'
              : `Ghi đè ${conflict.backupNoteCount} ghi chú từ ${conflict.exportedAtLabel}?`}
          </AppText>
          <AppText color={colors.textSecondary} style={styles.body} variant="noteBody">
            {conflict == null
              ? 'Bản sao lưu sẽ thay thế dữ liệu hiện tại.'
              : `Bản sao lưu ${conflict.sourceLabel} sẽ thay thế ${conflict.existingNoteCount} ghi chú hiện tại.`}
          </AppText>

          <View style={styles.actions}>
            <Pressable onPress={onCancel} style={styles.secondaryButton} testID="cancel-restore-button">
              <AppText variant="noteTitle">Hủy</AppText>
            </Pressable>
            <Pressable onPress={onConfirm} style={styles.primaryButton} testID="confirm-restore-button">
              <AppText color={colors.surface} variant="noteTitle">
                Ghi đè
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

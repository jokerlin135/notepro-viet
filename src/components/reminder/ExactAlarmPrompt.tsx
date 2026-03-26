import { Modal, Pressable, StyleSheet, View } from 'react-native';

import { colors, spacing } from '../../constants';
import { AppText } from '../ui/AppText';

type ExactAlarmPromptProps = {
  onClose: () => void;
  onOpenSettings: () => void;
  visible: boolean;
};

export function ExactAlarmPrompt({
  onClose,
  onOpenSettings,
  visible,
}: ExactAlarmPromptProps) {
  return (
    <Modal animationType="fade" onRequestClose={onClose} transparent={true} visible={visible}>
      <View style={styles.backdrop} testID="exact-alarm-modal">
        <View style={styles.dialog}>
          <AppText style={styles.title} variant="appBarTitle">
            Bật nhắc chính xác?
          </AppText>
          <AppText color={colors.textSecondary} style={styles.body} variant="noteBody">
            Android có thể trì hoãn thông báo nếu quyền nhắc chính xác chưa được bật.
          </AppText>

          <View style={styles.actions}>
            <Pressable onPress={onClose} style={styles.secondaryButton} testID="exact-alarm-later-button">
              <AppText variant="noteTitle">Để sau</AppText>
            </Pressable>
            <Pressable
              onPress={onOpenSettings}
              style={styles.primaryButton}
              testID="exact-alarm-settings-button"
            >
              <AppText color={colors.surface} variant="noteTitle">
                Mở Cài đặt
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
    backgroundColor: colors.brandRed,
  },
});

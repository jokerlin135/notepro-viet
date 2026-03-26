import { Modal, Pressable, StyleSheet, View } from 'react-native';

import { colors, spacing } from '../../constants';
import { AppText } from '../ui/AppText';

type BatteryOptimizationSheetProps = {
  onClose: () => void;
  onOpenSettings: () => void;
  visible: boolean;
};

export function BatteryOptimizationSheet({
  onClose,
  onOpenSettings,
  visible,
}: BatteryOptimizationSheetProps) {
  return (
    <Modal animationType="slide" onRequestClose={onClose} transparent={true} visible={visible}>
      <Pressable onPress={onClose} style={styles.backdrop}>
        <Pressable style={styles.sheet} testID="battery-optimization-sheet">
          <View style={styles.handle} />
          <AppText style={styles.title} variant="appBarTitle">
            Giữ nhắc ổn định
          </AppText>
          <AppText color={colors.textSecondary} style={styles.body} variant="noteBody">
            Một số máy Android chặn thông báo khi ứng dụng bị tối ưu pin quá mạnh.
          </AppText>

          <View style={styles.actions}>
            <Pressable
              onPress={onClose}
              style={styles.secondaryButton}
              testID="battery-later-button"
            >
              <AppText variant="noteTitle">Để sau</AppText>
            </Pressable>
            <Pressable
              onPress={onOpenSettings}
              style={styles.primaryButton}
              testID="battery-settings-button"
            >
              <AppText color={colors.surface} variant="noteTitle">
                Mở Cài đặt
              </AppText>
            </Pressable>
          </View>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(33,33,33,0.32)',
  },
  sheet: {
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.xxl,
    paddingTop: spacing.md,
    paddingBottom: spacing.xxl,
    gap: spacing.md,
  },
  handle: {
    width: 48,
    height: 4,
    borderRadius: 999,
    backgroundColor: '#E0E0E0',
    alignSelf: 'center',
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

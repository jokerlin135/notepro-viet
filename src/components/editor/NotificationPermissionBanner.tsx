import { Pressable, StyleSheet, View } from 'react-native';

import { colors, spacing } from '../../constants';
import { AppText } from '../ui/AppText';

type NotificationPermissionBannerProps = {
  onPress: () => void;
};

export function NotificationPermissionBanner({
  onPress,
}: NotificationPermissionBannerProps) {
  return (
    <Pressable
      onPress={onPress}
      style={styles.banner}
      testID="notification-permission-banner"
    >
      <View style={styles.copy}>
        <AppText color={colors.surface} variant="noteTitle">
          Thông báo đang bị tắt
        </AppText>
        <AppText color={colors.surface} variant="helperText">
          Bật ngay để nhắc ngày giỗ hoạt động ổn định.
        </AppText>
      </View>
      <View style={styles.button}>
        <AppText color={colors.notifBanner} variant="helperText">
          Bật ngay
        </AppText>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  banner: {
    borderRadius: 18,
    backgroundColor: colors.notifBanner,
    padding: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  copy: {
    flex: 1,
    gap: spacing.xs,
  },
  button: {
    minHeight: 40,
    borderRadius: 12,
    paddingHorizontal: spacing.md,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.surface,
  },
});

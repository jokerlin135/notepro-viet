import { ActivityIndicator, Pressable, StyleSheet, View } from 'react-native';

import { colors, spacing } from '../../constants';
import type { BackupOperation, BackupRuntimeBanner } from '../../services/backup/backupRuntimeStorage';
import { AppText } from '../ui/AppText';

export type SettingsBackupStatus =
  | BackupRuntimeBanner
  | {
      kind: 'progress';
      message: string;
      operation: BackupOperation;
    };

type BackupStatusBannerProps = {
  onRetry?: () => void;
  status: SettingsBackupStatus;
};

function getBannerPalette(status: SettingsBackupStatus): {
  backgroundColor: string;
  textColor: string;
} {
  if (status.kind === 'info') {
    return {
      backgroundColor: colors.surfaceVariant,
      textColor: colors.textPrimary,
    };
  }

  if (status.kind === 'success') {
    return {
      backgroundColor: colors.success,
      textColor: colors.surface,
    };
  }

  if (status.kind === 'error') {
    return {
      backgroundColor: colors.error,
      textColor: colors.surface,
    };
  }

  if (status.kind === 'queued') {
    return {
      backgroundColor: colors.warning,
      textColor: colors.surface,
    };
  }

  return {
    backgroundColor: colors.brandOrange,
    textColor: colors.surface,
  };
}

export function BackupStatusBanner({ onRetry, status }: BackupStatusBannerProps) {
  if (status.kind === 'idle') {
    return null;
  }

  const palette = getBannerPalette(status);
  const showRetryAction =
    onRetry != null &&
    (status.kind === 'queued' || (status.kind === 'error' && status.retryable));

  return (
    <View
      style={[styles.banner, { backgroundColor: palette.backgroundColor }]}
      testID="backup-status-banner"
    >
      <View style={styles.copy}>
        {status.kind === 'progress' ? (
          <ActivityIndicator color={palette.textColor} size="small" testID="backup-status-progress" />
        ) : null}
        <AppText color={palette.textColor} style={styles.message} variant="noteTitle">
          {status.message}
        </AppText>
      </View>
      {showRetryAction ? (
        <Pressable onPress={onRetry} style={styles.retryButton} testID="backup-status-retry-button">
          <AppText color={palette.backgroundColor} variant="helperText">
            Thử lại
          </AppText>
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  banner: {
    borderRadius: 18,
    padding: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  copy: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  message: {
    flex: 1,
  },
  retryButton: {
    minHeight: 38,
    borderRadius: 12,
    paddingHorizontal: spacing.md,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.surface,
  },
});

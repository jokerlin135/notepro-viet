import { Pressable, ScrollView, StyleSheet, View } from 'react-native';

import { colors, spacing } from '../../constants';
import type { RestoreConflictMetadata } from '../../services/backup/backupService';
import { AppScreen } from '../ui/AppScreen';
import { AppText } from '../ui/AppText';
import { BackupStatusBanner, type SettingsBackupStatus } from './BackupStatusBanner';
import { PrepReminderDefaultSelector } from './PrepReminderDefaultSelector';
import { RestoreConflictDialog } from './RestoreConflictDialog';

type SettingsScreenProps = {
  appVersion: string;
  busy: boolean;
  noteCount: number;
  onBack: () => void;
  onBackupToDrive: () => void;
  onCancelRestore: () => void;
  onConfirmRestore: () => void;
  onExportLocal: () => void;
  onImportLocal: () => void;
  onPrepReminderDefaultChange: (value: number | null) => void;
  onRestoreFromDrive: () => void;
  onRetryBackup?: () => void;
  prepReminderDefaultDays: number | null;
  restoreConflict: (RestoreConflictMetadata & { sourceLabel: string }) | null;
  status: SettingsBackupStatus;
};

type SettingsActionRowProps = {
  body: string;
  disabled?: boolean;
  onPress: () => void;
  testID: string;
  title: string;
};

function SettingsActionRow({
  body,
  disabled = false,
  onPress,
  testID,
  title,
}: SettingsActionRowProps) {
  return (
    <Pressable
      disabled={disabled}
      onPress={onPress}
      style={[styles.actionRow, disabled ? styles.actionRowDisabled : undefined]}
      testID={testID}
    >
      <View style={styles.actionCopy}>
        <AppText variant="noteTitle">{title}</AppText>
        <AppText color={colors.textSecondary} variant="helperText">
          {body}
        </AppText>
      </View>
      <AppText color={colors.brandOrange} variant="noteTitle">
        Đi
      </AppText>
    </Pressable>
  );
}

export function SettingsScreen({
  appVersion,
  busy,
  noteCount,
  onBack,
  onBackupToDrive,
  onCancelRestore,
  onConfirmRestore,
  onExportLocal,
  onImportLocal,
  onPrepReminderDefaultChange,
  onRestoreFromDrive,
  onRetryBackup,
  prepReminderDefaultDays,
  restoreConflict,
  status,
}: SettingsScreenProps) {
  return (
    <AppScreen style={styles.screen}>
      <View style={styles.header}>
        <Pressable onPress={onBack} style={styles.headerButton} testID="settings-back-button">
          <AppText color={colors.brandOrange} variant="noteTitle">
            Quay lại
          </AppText>
        </Pressable>
        <AppText style={styles.headerTitle} variant="appBarTitle">
          Cài đặt & Sao lưu
        </AppText>
        <View style={styles.headerSpacer} />
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {status.kind !== 'idle' ? <BackupStatusBanner onRetry={onRetryBackup} status={status} /> : null}

        <View style={styles.card}>
          <AppText variant="noteTitle">Dữ liệu hiện tại</AppText>
          <AppText color={colors.textSecondary} variant="noteBody">
            Đang có {noteCount} ghi chú trên thiết bị. Sao lưu Drive và file JSON dùng cùng một
            định dạng khôi phục.
          </AppText>
          <View style={styles.actionsGroup}>
            <SettingsActionRow
              body="Sao lưu toàn bộ ghi chú lên Google Drive."
              disabled={busy}
              onPress={onBackupToDrive}
              testID="backup-drive-button"
              title="Sao lưu Google Drive"
            />
            <SettingsActionRow
              body="Lưu file JSON về thiết bị khi cần dự phòng thủ công."
              disabled={busy}
              onPress={onExportLocal}
              testID="backup-local-button"
              title="Lưu file JSON"
            />
          </View>
        </View>

        <View style={styles.card}>
          <AppText variant="noteTitle">Khôi phục</AppText>
          <AppText color={colors.textSecondary} variant="noteBody">
            Luôn kiểm tra schema trước khi ghi đè dữ liệu hiện tại.
          </AppText>
          <View style={styles.actionsGroup}>
            <SettingsActionRow
              body="Tải bản sao lưu mới nhất từ Google Drive."
              disabled={busy}
              onPress={onRestoreFromDrive}
              testID="restore-drive-button"
              title="Khôi phục từ Drive"
            />
            <SettingsActionRow
              body="Chọn file JSON đã lưu trước đó để khôi phục."
              disabled={busy}
              onPress={onImportLocal}
              testID="restore-local-button"
              title="Chọn file JSON"
            />
          </View>
        </View>

        <PrepReminderDefaultSelector
          onSelect={onPrepReminderDefaultChange}
          selectedValue={prepReminderDefaultDays}
        />

        <View style={styles.versionCard}>
          <AppText variant="noteTitle">Phiên bản ứng dụng</AppText>
          <AppText color={colors.textSecondary} testID="settings-app-version" variant="noteBody">
            {appVersion}
          </AppText>
        </View>
      </ScrollView>

      <RestoreConflictDialog
        conflict={restoreConflict}
        onCancel={onCancelRestore}
        onConfirm={onConfirmRestore}
      />
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  screen: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.lg,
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
    paddingBottom: spacing.hero,
  },
  card: {
    borderRadius: 20,
    backgroundColor: colors.surface,
    padding: spacing.lg,
    gap: spacing.sm,
  },
  actionsGroup: {
    marginTop: spacing.sm,
    gap: spacing.sm,
  },
  actionRow: {
    minHeight: 60,
    borderRadius: 16,
    backgroundColor: colors.surfaceVariant,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  actionRowDisabled: {
    opacity: 0.6,
  },
  actionCopy: {
    flex: 1,
    gap: spacing.xs,
  },
  versionCard: {
    borderRadius: 20,
    backgroundColor: colors.surface,
    padding: spacing.lg,
    gap: spacing.xs,
  },
});

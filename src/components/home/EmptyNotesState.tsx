import { Pressable, StyleSheet, View } from 'react-native';

import { colors, spacing } from '../../constants';
import { AppText } from '../ui/AppText';

type EmptyNotesStateProps = {
  onCreateNote: () => void;
};

export function EmptyNotesState({ onCreateNote }: EmptyNotesStateProps) {
  return (
    <View style={styles.container}>
      <View style={styles.illustration} accessibilityRole="image">
        <View style={[styles.sheet, styles.backSheet]} />
        <View style={[styles.sheet, styles.frontSheet]}>
          <View style={styles.line} />
          <View style={[styles.line, styles.lineShort]} />
          <View style={[styles.line, styles.lineTiny]} />
        </View>
      </View>

      <View style={styles.copy}>
        <AppText style={styles.title} variant="appBarTitle">
          Chưa có ghi chú nào
        </AppText>
        <AppText color={colors.textSecondary} style={styles.body} variant="noteBody">
          Tạo ghi chú giỗ đầu tiên để lưu tên người thân, việc cần chuẩn bị và những điều cần
          nhớ.
        </AppText>
      </View>

      <Pressable onPress={onCreateNote} style={styles.cta} testID="empty-state-create-button">
        <AppText color={colors.surface} style={styles.ctaText} variant="noteTitle">
          Tạo ghi chú giỗ
        </AppText>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: spacing.display,
    gap: spacing.xxl,
  },
  illustration: {
    width: 148,
    height: 132,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sheet: {
    position: 'absolute',
    width: 96,
    height: 120,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(230,81,0,0.12)',
    backgroundColor: colors.surface,
    shadowColor: '#2F1A05',
    shadowOpacity: 0.08,
    shadowRadius: 10,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    elevation: 2,
  },
  backSheet: {
    transform: [{ rotate: '-10deg' }, { translateX: -18 }],
    backgroundColor: colors.surfaceVariant,
  },
  frontSheet: {
    justifyContent: 'center',
    alignItems: 'center',
    gap: spacing.sm,
    paddingHorizontal: spacing.md,
  },
  line: {
    width: '100%',
    height: 8,
    borderRadius: 999,
    backgroundColor: '#FFE0B2',
  },
  lineShort: {
    width: '72%',
  },
  lineTiny: {
    width: '48%',
  },
  copy: {
    gap: spacing.sm,
    alignItems: 'center',
  },
  title: {
    textAlign: 'center',
  },
  body: {
    textAlign: 'center',
    maxWidth: 280,
  },
  cta: {
    minWidth: 196,
    minHeight: 48,
    paddingHorizontal: spacing.xxl,
    paddingVertical: spacing.md,
    borderRadius: 999,
    backgroundColor: colors.brandOrange,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#2F1A05',
    shadowOpacity: 0.16,
    shadowRadius: 12,
    shadowOffset: {
      width: 0,
      height: 6,
    },
    elevation: 4,
  },
  ctaText: {
    textAlign: 'center',
  },
});

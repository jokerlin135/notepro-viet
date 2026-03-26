import { useEffect } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';

import { colors, spacing } from '../../constants';
import type { Note } from '../../types/note';
import { getNotePreview } from '../../services/noteTransforms';
import { AppText } from '../ui/AppText';

type NoteCardProps = {
  countdownLabel?: string | null;
  highlighted?: boolean;
  note: Note;
  onLongPress?: () => void;
  onPress?: () => void;
};

function getRgbChannel(hex: string, start: number): number {
  return Number.parseInt(hex.slice(start, start + 2), 16);
}

function isDarkColor(hex: string): boolean {
  const normalized = hex.replace('#', '');

  if (normalized.length !== 6) {
    return false;
  }

  const red = getRgbChannel(normalized, 0);
  const green = getRgbChannel(normalized, 2);
  const blue = getRgbChannel(normalized, 4);
  const brightness = red * 0.299 + green * 0.587 + blue * 0.114;

  return brightness < 160;
}

export function NoteCard({
  countdownLabel = null,
  highlighted = false,
  note,
  onLongPress,
  onPress,
}: NoteCardProps) {
  const preview = getNotePreview(note);
  const darkBackground = isDarkColor(note.color);
  const titleColor = darkBackground ? colors.surface : colors.textPrimary;
  const bodyColor = darkBackground ? 'rgba(255,255,255,0.82)' : colors.textSecondary;
  const metaColor = darkBackground ? 'rgba(255,255,255,0.72)' : colors.textSecondary;
  const chipTextColor = darkBackground ? colors.surface : colors.brandRedDark;
  const scale = useSharedValue(1);

  useEffect(() => {
    if (!highlighted) {
      scale.value = 1;
      return;
    }

    scale.value = 1.04;
    scale.value = withSpring(1, {
      damping: 16,
      mass: 0.8,
      stiffness: 280,
    });
  }, [highlighted, scale]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <Animated.View style={animatedStyle}>
      <Pressable
        accessibilityRole="button"
        accessibilityState={highlighted ? { selected: true } : undefined}
        onLongPress={onLongPress}
        onPress={onPress}
        style={({ pressed }) => [
          styles.card,
          highlighted ? styles.cardHighlighted : undefined,
          {
            backgroundColor: note.color,
            opacity: pressed ? 0.9 : 1,
          },
        ]}
        testID={`note-card-${note.id}`}
      >
        <View style={styles.content}>
          <AppText color={titleColor} numberOfLines={2} style={styles.title} variant="noteTitle">
            {note.title.trim().length > 0 ? note.title : 'Chưa có tiêu đề'}
          </AppText>
          <AppText color={bodyColor} numberOfLines={4} style={styles.preview} variant="noteBody">
            {preview}
          </AppText>
        </View>
        <View style={[styles.footer, countdownLabel != null ? styles.footerReminder : undefined]}>
          <AppText color={metaColor} style={styles.meta} variant="helperText">
            {note.type === 'checklist' ? 'Danh sách' : 'Ghi chú'}
          </AppText>
          {countdownLabel != null ? (
            <View style={styles.countdownChip} testID={`countdown-chip-${note.id}`}>
              <AppText color={chipTextColor} variant="helperText">
                {countdownLabel}
              </AppText>
            </View>
          ) : null}
        </View>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '48%',
    minHeight: 136,
    padding: spacing.md,
    borderRadius: 12,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: 'rgba(0,0,0,0.08)',
    justifyContent: 'space-between',
    shadowColor: '#2F1A05',
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    elevation: 2,
  },
  cardHighlighted: {
    borderColor: 'rgba(183,28,28,0.28)',
    shadowOpacity: 0.14,
    shadowRadius: 12,
  },
  content: {
    gap: spacing.sm,
  },
  title: {
    minHeight: 24,
  },
  preview: {
    minHeight: 60,
  },
  footer: {
    marginTop: spacing.lg,
    minHeight: 24,
    justifyContent: 'flex-end',
    alignItems: 'flex-end',
  },
  footerReminder: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  meta: {
    textTransform: 'uppercase',
    letterSpacing: 0.4,
  },
  countdownChip: {
    borderRadius: 999,
    backgroundColor: 'rgba(255,255,255,0.72)',
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
  },
});

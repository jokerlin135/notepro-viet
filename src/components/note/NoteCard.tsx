import { Pressable, StyleSheet, View } from 'react-native';

import { colors, spacing } from '../../constants';
import type { Note } from '../../types/note';
import { AppText } from '../ui/AppText';
import { getNotePreview } from '../../services/noteTransforms';

type NoteCardProps = {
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

export function NoteCard({ note, onLongPress, onPress }: NoteCardProps) {
  const preview = getNotePreview(note);
  const darkBackground = isDarkColor(note.color);
  const titleColor = darkBackground ? colors.surface : colors.textPrimary;
  const bodyColor = darkBackground ? 'rgba(255,255,255,0.82)' : colors.textSecondary;
  const metaColor = darkBackground ? 'rgba(255,255,255,0.72)' : colors.textSecondary;

  return (
    <Pressable
      accessibilityRole="button"
      onLongPress={onLongPress}
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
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
      <View style={styles.footer}>
        <AppText color={metaColor} style={styles.meta} variant="helperText">
          {note.type === 'checklist' ? 'Danh sách' : 'Ghi chú'}
        </AppText>
      </View>
    </Pressable>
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
    alignItems: 'flex-end',
  },
  meta: {
    textTransform: 'uppercase',
    letterSpacing: 0.4,
  },
});

import { Pressable, ScrollView, StyleSheet, View } from 'react-native';

import { colors, spacing } from '../../constants';
import type { HomeFeedHeader, HomeFeedItem } from '../../services/home/homeFeed';
import { NoteCard } from '../note/NoteCard';
import { AppScreen } from '../ui/AppScreen';
import { AppText } from '../ui/AppText';
import { EmptyNotesState } from './EmptyNotesState';
import { LunarHeaderBar } from './LunarHeaderBar';

type HomeScreenProps = {
  header: HomeFeedHeader;
  highlightedNoteId?: string | null;
  menuVisible: boolean;
  notes: HomeFeedItem[];
  onCreateNote: () => void;
  onOpenSettings: () => void;
  onOpenNote: (id: string) => void;
  onRequestDelete: (id: string) => void;
  onToggleMenu: () => void;
};

export function HomeScreen({
  header,
  highlightedNoteId = null,
  menuVisible,
  notes,
  onCreateNote,
  onOpenSettings,
  onOpenNote,
  onRequestDelete,
  onToggleMenu,
}: HomeScreenProps) {
  return (
    <AppScreen style={styles.screen}>
      <View style={styles.header}>
        <AppText color={colors.surface} style={styles.title} variant="appBarTitle">
          NotePro
        </AppText>
        <View style={styles.menuWrap}>
          <Pressable onPress={onToggleMenu} style={styles.menuButton} testID="overflow-menu-button">
            <AppText color={colors.surface} style={styles.menuIcon} variant="appBarTitle">
              ⋮
            </AppText>
          </Pressable>

          {menuVisible ? (
            <View style={styles.menu}>
              <Pressable
                onPress={onOpenSettings}
                style={styles.menuItem}
                testID="open-settings-menu-item"
              >
                <AppText variant="noteBody">Cài đặt & Sao lưu</AppText>
              </Pressable>
              <View style={styles.menuDivider} />
              <Pressable style={styles.menuItem}>
                <AppText variant="noteBody">Giới thiệu</AppText>
              </Pressable>
            </View>
          ) : null}
        </View>
      </View>

      {notes.length === 0 ? (
        <EmptyNotesState onCreateNote={onCreateNote} />
      ) : (
        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          <LunarHeaderBar header={header} />
          <View style={styles.grid}>
            {notes.map((item) => (
              <NoteCard
                countdownLabel={item.countdownLabel}
                highlighted={item.note.id === highlightedNoteId}
                key={item.note.id}
                note={item.note}
                onLongPress={() => onRequestDelete(item.note.id)}
                onPress={() => onOpenNote(item.note.id)}
              />
            ))}
          </View>
        </ScrollView>
      )}

      <Pressable onPress={onCreateNote} style={styles.fab} testID="create-note-fab">
        <AppText color={colors.surface} style={styles.fabLabel} variant="appBarTitle">
          +
        </AppText>
      </Pressable>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  screen: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.lg,
  },
  header: {
    backgroundColor: colors.brandOrange,
    borderRadius: 20,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.lg,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: '#2F1A05',
    shadowOpacity: 0.14,
    shadowRadius: 14,
    shadowOffset: {
      width: 0,
      height: 8,
    },
    elevation: 4,
  },
  title: {
    flexShrink: 1,
  },
  menuWrap: {
    position: 'relative',
    alignItems: 'flex-end',
  },
  menuButton: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 22,
    backgroundColor: 'rgba(255,255,255,0.14)',
  },
  menuIcon: {
    lineHeight: 24,
  },
  menu: {
    position: 'absolute',
    top: 52,
    right: 0,
    minWidth: 188,
    borderRadius: 14,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.08)',
    shadowColor: '#2F1A05',
    shadowOpacity: 0.12,
    shadowRadius: 14,
    shadowOffset: {
      width: 0,
      height: 8,
    },
    elevation: 5,
    zIndex: 10,
  },
  menuItem: {
    minHeight: 44,
    justifyContent: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },
  menuDivider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: 'rgba(0,0,0,0.08)',
  },
  scrollContent: {
    paddingTop: spacing.xl,
    paddingBottom: spacing.hero,
    gap: spacing.lg,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: spacing.md,
  },
  fab: {
    position: 'absolute',
    right: spacing.xl,
    bottom: spacing.xl,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.brandOrange,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#2F1A05',
    shadowOpacity: 0.18,
    shadowRadius: 14,
    shadowOffset: {
      width: 0,
      height: 8,
    },
    elevation: 6,
  },
  fabLabel: {
    fontSize: 28,
    lineHeight: 28,
    marginTop: -2,
  },
});

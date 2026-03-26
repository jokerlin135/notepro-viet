import { Modal, Pressable, StyleSheet, View } from 'react-native';

import { NOTE_COLORS } from '../../constants/noteColors';
import { colors, spacing } from '../../constants';
import { AppText } from '../ui/AppText';

type ColorPickerSheetProps = {
  onClose: () => void;
  onSelectColor: (color: string) => void;
  selectedColor: string;
  visible: boolean;
};

export function ColorPickerSheet({
  onClose,
  onSelectColor,
  selectedColor,
  visible,
}: ColorPickerSheetProps) {
  return (
    <Modal animationType="slide" onRequestClose={onClose} transparent={true} visible={visible}>
      <Pressable onPress={onClose} style={styles.backdrop}>
        <Pressable style={styles.sheet}>
          <View style={styles.handle} />
          <AppText style={styles.title} variant="appBarTitle">
            Chọn màu ghi chú
          </AppText>
          <View style={styles.grid}>
            {NOTE_COLORS.map((option, index) => (
              <Pressable
                key={option.value}
                accessibilityLabel={option.label}
                onPress={() => onSelectColor(option.value)}
                style={[
                  styles.swatch,
                  { backgroundColor: option.value },
                  selectedColor === option.value ? styles.swatchSelected : undefined,
                ]}
                testID={`color-swatch-${index}`}
              />
            ))}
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
    gap: spacing.lg,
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
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: spacing.md,
  },
  swatch: {
    width: '18%',
    aspectRatio: 1,
    minWidth: 44,
    minHeight: 44,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.08)',
  },
  swatchSelected: {
    borderColor: colors.brandOrange,
    borderWidth: 3,
  },
});

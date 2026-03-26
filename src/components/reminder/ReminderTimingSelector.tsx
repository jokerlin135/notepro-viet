import { Pressable, StyleSheet, View } from 'react-native';

import { colors, spacing } from '../../constants';
import { AppText } from '../ui/AppText';

type ReminderTimingOption<T extends number | null> = {
  label: string;
  value: T;
};

type ReminderTimingSelectorProps<T extends number | null> = {
  helperText?: string;
  onSelect: (value: T) => void;
  options: ReminderTimingOption<T>[];
  selectedValue: T;
  testIDPrefix: string;
  title: string;
};

function getOptionTestId(testIDPrefix: string, value: number | null): string {
  return value == null ? `${testIDPrefix}-option-off` : `${testIDPrefix}-option-${value}`;
}

export function ReminderTimingSelector<T extends number | null>({
  helperText,
  onSelect,
  options,
  selectedValue,
  testIDPrefix,
  title,
}: ReminderTimingSelectorProps<T>) {
  return (
    <View style={styles.card}>
      <AppText variant="noteTitle">{title}</AppText>
      {helperText != null ? (
        <AppText color={colors.textSecondary} variant="helperText">
          {helperText}
        </AppText>
      ) : null}

      <View style={styles.row}>
        {options.map((option) => {
          const isSelected = option.value === selectedValue;

          return (
            <Pressable
              key={`${testIDPrefix}-${option.label}`}
              onPress={() => onSelect(option.value)}
              style={[styles.option, isSelected ? styles.optionSelected : undefined]}
              testID={getOptionTestId(testIDPrefix, option.value)}
            >
              <AppText
                color={isSelected ? colors.surface : colors.textSecondary}
                variant="helperText"
              >
                {option.label}
              </AppText>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

export type ReminderTimingSelectorOption<T extends number | null> = ReminderTimingOption<T>;

const styles = StyleSheet.create({
  card: {
    borderRadius: 20,
    backgroundColor: colors.surface,
    padding: spacing.lg,
    gap: spacing.sm,
  },
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  option: {
    minWidth: 56,
    minHeight: 40,
    borderRadius: 14,
    paddingHorizontal: spacing.md,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.surfaceVariant,
  },
  optionSelected: {
    backgroundColor: colors.brandOrange,
  },
});

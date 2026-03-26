import { useEffect, useRef } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  type NativeScrollEvent,
  type NativeSyntheticEvent,
  View,
} from 'react-native';

import { colors, spacing } from '../../constants';
import { AppText } from '../ui/AppText';
import type { PickerOption } from '../../services/lunar/lunarPicker';

const WHEEL_ROW_HEIGHT = 44;
const WHEEL_VISIBLE_ROWS = 5;

type WheelColumnProps = {
  label: string;
  onSelect: (value: number) => void;
  options: PickerOption[];
  selectedValue: number;
  testIDPrefix: string;
};

type LunarWheelPickerProps = {
  dayOptions: PickerOption[];
  monthOptions: PickerOption[];
  onSelectDay: (day: number) => void;
  onSelectMonth: (month: number) => void;
  selectedDay: number;
  selectedMonth: number;
};

function clampIndex(index: number, maxIndex: number): number {
  return Math.max(0, Math.min(index, maxIndex));
}

function WheelColumn({
  label,
  onSelect,
  options,
  selectedValue,
  testIDPrefix,
}: WheelColumnProps) {
  const scrollViewRef = useRef<ScrollView>(null);

  useEffect(() => {
    const selectedIndex = options.findIndex((option) => option.value === selectedValue);
    if (selectedIndex < 0) {
      return;
    }

    scrollViewRef.current?.scrollTo?.({
      animated: false,
      y: selectedIndex * WHEEL_ROW_HEIGHT,
    });
  }, [options, selectedValue]);

  const handleScrollEnd = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const nearestIndex = clampIndex(
      Math.round(event.nativeEvent.contentOffset.y / WHEEL_ROW_HEIGHT),
      options.length - 1
    );
    const nextValue = options[nearestIndex]?.value;

    if (nextValue != null && nextValue !== selectedValue) {
      onSelect(nextValue);
    }
  };

  return (
    <View style={styles.column}>
      <AppText color={colors.textSecondary} style={styles.columnLabel} variant="helperText">
        {label}
      </AppText>
      <View style={styles.wheelFrame}>
        <View pointerEvents="none" style={styles.selectionOverlay} />
        <ScrollView
          contentContainerStyle={styles.wheelContent}
          decelerationRate="fast"
          onMomentumScrollEnd={handleScrollEnd}
          onScrollEndDrag={handleScrollEnd}
          ref={scrollViewRef}
          showsVerticalScrollIndicator={false}
          snapToInterval={WHEEL_ROW_HEIGHT}
          testID={`${testIDPrefix}-wheel`}
        >
          {options.map((option) => {
            const selected = option.value === selectedValue;

            return (
              <Pressable
                key={`${testIDPrefix}-${option.value}`}
                onPress={() => onSelect(option.value)}
                style={[styles.option, selected ? styles.optionSelected : undefined]}
                testID={`${testIDPrefix}-option-${option.value}`}
              >
                <AppText
                  color={selected ? colors.brandOrange : colors.textPrimary}
                  variant="noteTitle"
                >
                  {option.label}
                </AppText>
              </Pressable>
            );
          })}
        </ScrollView>
      </View>
    </View>
  );
}

export function LunarWheelPicker({
  dayOptions,
  monthOptions,
  onSelectDay,
  onSelectMonth,
  selectedDay,
  selectedMonth,
}: LunarWheelPickerProps) {
  return (
    <View style={styles.container}>
      <WheelColumn
        label="Ngày"
        onSelect={onSelectDay}
        options={dayOptions}
        selectedValue={selectedDay}
        testIDPrefix="lunar-day"
      />
      <WheelColumn
        label="Tháng"
        onSelect={onSelectMonth}
        options={monthOptions}
        selectedValue={selectedMonth}
        testIDPrefix="lunar-month"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  column: {
    flex: 1,
    gap: spacing.sm,
  },
  columnLabel: {
    textAlign: 'center',
  },
  wheelFrame: {
    height: WHEEL_ROW_HEIGHT * WHEEL_VISIBLE_ROWS,
    overflow: 'hidden',
    borderRadius: 20,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.08)',
  },
  wheelContent: {
    paddingVertical: WHEEL_ROW_HEIGHT * 2,
  },
  selectionOverlay: {
    position: 'absolute',
    left: spacing.sm,
    right: spacing.sm,
    top: WHEEL_ROW_HEIGHT * 2,
    height: WHEEL_ROW_HEIGHT,
    borderRadius: 14,
    backgroundColor: '#FFF3E0',
    borderWidth: 1,
    borderColor: 'rgba(230,81,0,0.16)',
    zIndex: 1,
  },
  option: {
    height: WHEEL_ROW_HEIGHT,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 14,
    marginHorizontal: spacing.sm,
  },
  optionSelected: {
    backgroundColor: 'rgba(230,81,0,0.06)',
  },
});

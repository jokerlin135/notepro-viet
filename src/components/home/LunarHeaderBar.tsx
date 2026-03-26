import { StyleSheet, View } from 'react-native';

import { colors, spacing } from '../../constants';
import type { HomeFeedHeader } from '../../services/home/homeFeed';
import { AppText } from '../ui/AppText';

type LunarHeaderBarProps = {
  header: HomeFeedHeader;
};

export function LunarHeaderBar({ header }: LunarHeaderBarProps) {
  return (
    <View style={styles.card} testID="lunar-header-bar">
      <AppText
        color={header.kind === 'upcoming' ? colors.brandRedDark : colors.textSecondary}
        style={styles.text}
        testID="lunar-header-text"
        variant="helperText"
      >
        {header.text}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 18,
    backgroundColor: colors.surfaceVariant,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },
  text: {
    lineHeight: 20,
  },
});

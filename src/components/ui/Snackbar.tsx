import { StyleSheet, View } from 'react-native';

import { colors, spacing } from '../../constants';
import { AppText } from './AppText';

type SnackbarProps = {
  message: string | null;
};

export function Snackbar({ message }: SnackbarProps) {
  if (message == null) {
    return null;
  }

  return (
    <View pointerEvents="none" style={styles.wrap} testID="snackbar-message">
      <View style={styles.surface}>
        <AppText color={colors.surface} style={styles.text} variant="helperText">
          {message}
        </AppText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    position: 'absolute',
    left: spacing.lg,
    right: spacing.lg,
    bottom: spacing.xxxl,
    alignItems: 'center',
  },
  surface: {
    minHeight: 44,
    maxWidth: '100%',
    borderRadius: 16,
    backgroundColor: colors.textPrimary,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    shadowColor: '#000000',
    shadowOpacity: 0.18,
    shadowRadius: 10,
    shadowOffset: {
      width: 0,
      height: 6,
    },
    elevation: 6,
  },
  text: {
    lineHeight: 18,
  },
});

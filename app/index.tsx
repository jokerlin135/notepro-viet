import { StyleSheet, View } from 'react-native';

import { AppScreen } from '../src/components/ui/AppScreen';
import { AppText } from '../src/components/ui/AppText';
import { colors, spacing } from '../src/constants';

export default function HomeScreen() {
  return (
    <AppScreen style={styles.screen}>
      <View style={styles.card}>
        <AppText color={colors.brandOrange} style={styles.kicker} variant="helperText">
          Ghi chú giỗ
        </AppText>
        <AppText style={styles.title} variant="appBarTitle">
          NotePro
        </AppText>
        <AppText variant="noteBody">
          Tưởng nhớ ông bà với ghi chú rõ ràng, dễ đọc và nhắc âm lịch đúng trọng tâm.
        </AppText>
        <AppText color={colors.textSecondary} variant="helperText">
          Nhắc âm lịch, lưu nháp tự động và cấu trúc dữ liệu sẽ được hoàn thiện ở các plan tiếp theo.
        </AppText>
      </View>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  screen: {
    justifyContent: 'center',
  },
  card: {
    width: '100%',
    maxWidth: 360,
    alignSelf: 'center',
    padding: spacing.xxl,
    borderRadius: 20,
    backgroundColor: colors.surface,
    gap: spacing.lg,
    shadowColor: '#2F1A05',
    shadowOpacity: 0.08,
    shadowRadius: 18,
    shadowOffset: {
      width: 0,
      height: 10,
    },
    elevation: 4,
  },
  kicker: {
    textTransform: 'uppercase',
    letterSpacing: 0.8,
  },
  title: {
    fontSize: 32,
    lineHeight: 40,
  },
});

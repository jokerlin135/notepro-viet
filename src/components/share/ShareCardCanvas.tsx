import { StyleSheet, View } from 'react-native';

import { colors, fontFamily } from '../../constants';
import type { ShareCardPayload } from '../../services/share/shareCardService';
import { AppText } from '../ui/AppText';

type ShareCardCanvasProps = {
  payload: ShareCardPayload;
};

function getTitleFontSize(title: string): number {
  if (title.length > 28) {
    return 60;
  }

  if (title.length > 20) {
    return 72;
  }

  return 88;
}

export function ShareCardCanvas({ payload }: ShareCardCanvasProps) {
  return (
    <View collapsable={false} style={styles.canvas} testID="share-card-canvas">
      <View pointerEvents="none" style={styles.gradientBase} />
      <View pointerEvents="none" style={styles.gradientGlow} />
      <View pointerEvents="none" style={styles.gradientAccent} />

      <View style={styles.content}>
        <AppText
          color={colors.surface}
          numberOfLines={2}
          style={[styles.title, { fontSize: getTitleFontSize(payload.title) }]}
        >
          {payload.title}
        </AppText>
        <AppText color="rgba(255,255,255,0.72)" style={styles.lunarLabel}>
          {payload.lunarLabel}
        </AppText>
        <AppText color="rgba(255,255,255,0.58)" style={styles.solarLabel}>
          {payload.solarLabel}
        </AppText>
      </View>

      <AppText color="rgba(255,255,255,0.42)" style={styles.footer}>
        {payload.footerLabel}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  canvas: {
    width: 1080,
    height: 540,
    paddingHorizontal: 64,
    paddingVertical: 64,
    backgroundColor: colors.brandRedDark,
    justifyContent: 'space-between',
    overflow: 'hidden',
  },
  gradientBase: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: colors.brandRedDark,
  },
  gradientGlow: {
    position: 'absolute',
    top: -120,
    right: -180,
    width: 760,
    height: 760,
    borderRadius: 380,
    backgroundColor: 'rgba(255,255,255,0.08)',
    transform: [{ rotate: '-20deg' }],
  },
  gradientAccent: {
    position: 'absolute',
    top: -40,
    left: 180,
    width: 920,
    height: 920,
    borderRadius: 460,
    backgroundColor: colors.brandRed,
    transform: [{ rotate: '20deg' }],
    opacity: 0.92,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    gap: 18,
  },
  title: {
    fontFamily: fontFamily.bold,
    lineHeight: 104,
    textAlign: 'center',
  },
  lunarLabel: {
    fontFamily: fontFamily.medium,
    fontSize: 36,
    lineHeight: 50,
    textAlign: 'center',
  },
  solarLabel: {
    fontFamily: fontFamily.regular,
    fontSize: 28,
    lineHeight: 38,
    textAlign: 'center',
  },
  footer: {
    fontFamily: fontFamily.regular,
    fontSize: 20,
    lineHeight: 28,
    textAlign: 'center',
  },
});

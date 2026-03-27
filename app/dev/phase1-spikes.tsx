import { Link } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

const probes = [
  {
    title: '@dqcai/vn-lunar',
    status: 'Pending runtime probe',
    detail: 'Validate lunar conversion output against known Vietnamese dates.',
  },
  {
    title: 'WheelPicker',
    status: 'Pending candidate selection',
    detail: 'Confirm touch, scroll inertia, and readable labels on Android.',
  },
  {
    title: 'react-native-view-shot',
    status: 'Installed, pending capture check',
    detail: 'Confirm a captured image URI is returned from a mounted surface.',
  },
  {
    title: 'Android widget',
    status: 'Research-only in Phase 1',
    detail: 'Do not ship a widget here. Record feasibility and defer delivery.',
  },
];

export default function Phase1SpikesScreen() {
  return (
    <ScrollView contentContainerStyle={styles.content} style={styles.screen}>
      <Text style={styles.eyebrow}>Phase 1 spike harness</Text>
      <Text style={styles.title}>Compatibility probes</Text>
      <Text style={styles.body}>
        This route is reserved for manual validation of risky libraries before later phases depend on them.
      </Text>

      {probes.map((probe) => (
        <View key={probe.title} style={styles.card}>
          <Text style={styles.cardTitle}>{probe.title}</Text>
          <Text style={styles.cardStatus}>{probe.status}</Text>
          <Text style={styles.cardBody}>{probe.detail}</Text>
        </View>
      ))}

      <Link href={'/' as const} style={styles.link}>
        Return to home
      </Link>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#FFF8F2',
  },
  content: {
    padding: 24,
    gap: 16,
  },
  eyebrow: {
    fontSize: 13,
    fontWeight: '600',
    color: '#E65100',
    textTransform: 'uppercase',
    letterSpacing: 0.8,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#212121',
  },
  body: {
    fontSize: 16,
    lineHeight: 24,
    color: '#5F5146',
  },
  card: {
    padding: 18,
    borderRadius: 18,
    backgroundColor: '#FFFFFF',
    gap: 6,
  },
  cardTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#212121',
  },
  cardStatus: {
    fontSize: 14,
    fontWeight: '600',
    color: '#B71C1C',
  },
  cardBody: {
    fontSize: 15,
    lineHeight: 22,
    color: '#5F5146',
  },
  link: {
    fontSize: 16,
    fontWeight: '600',
    color: '#E65100',
  },
});

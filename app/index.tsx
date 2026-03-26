import { StyleSheet, Text, View } from 'react-native';

export default function HomeScreen() {
  return (
    <View style={styles.screen}>
      <View style={styles.card}>
        <Text style={styles.kicker}>Phase 1 foundation shell</Text>
        <Text style={styles.title}>NotePro</Text>
        <Text style={styles.body}>Ghi chu am lich dang duoc dung nen tang.</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    backgroundColor: '#FFF8F2',
  },
  card: {
    width: '100%',
    maxWidth: 360,
    padding: 24,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    gap: 8,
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
    fontSize: 13,
    fontWeight: '600',
    color: '#E65100',
    textTransform: 'uppercase',
    letterSpacing: 0.8,
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    color: '#212121',
  },
  body: {
    fontSize: 16,
    lineHeight: 24,
    color: '#5F5146',
  },
});

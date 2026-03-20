import React, {useState} from 'react';
import {
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  useColorScheme,
} from 'react-native';

const PURPLE = '#6C47FF';
const PURPLE_LIGHT = '#EDE9FF';

function App(): React.JSX.Element {
  const isDark = useColorScheme() === 'dark';
  const [count, setCount] = useState(0);

  const bg = isDark ? '#1a1a2e' : '#F8F7FF';
  const text = isDark ? '#FFFFFF' : '#1a1a2e';
  const card = isDark ? '#2a2a4a' : '#FFFFFF';

  return (
    <SafeAreaView style={[styles.root, {backgroundColor: bg}]}>
      <StatusBar
        barStyle={isDark ? 'light-content' : 'dark-content'}
        backgroundColor={bg}
      />

      <View style={styles.container}>
        {/* Header */}
        <View style={[styles.card, {backgroundColor: card}]}>
          <Text style={styles.rocket}>🚀</Text>
          <Text style={[styles.title, {color: text}]}>Codemagic CI/CD</Text>
          <Text style={[styles.subtitle, {color: PURPLE}]}>
            React Native Demo
          </Text>
        </View>

        {/* Counter */}
        <View style={[styles.card, styles.counterCard, {backgroundColor: card}]}>
          <Text style={[styles.label, {color: text}]}>Counter</Text>
          <Text style={[styles.count, {color: PURPLE}]}>{count}</Text>

          <View style={styles.buttons}>
            <TouchableOpacity
              style={[styles.btn, styles.btnSecondary, {backgroundColor: PURPLE_LIGHT}]}
              onPress={() => setCount(c => c - 1)}
              accessibilityLabel="Decrement">
              <Text style={[styles.btnText, {color: PURPLE}]}>−</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.btn, styles.btnReset, {borderColor: PURPLE}]}
              onPress={() => setCount(0)}
              accessibilityLabel="Reset">
              <Text style={[styles.btnText, {color: PURPLE}]}>Reset</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.btn, {backgroundColor: PURPLE}]}
              onPress={() => setCount(c => c + 1)}
              accessibilityLabel="Increment">
              <Text style={[styles.btnText, {color: '#FFF'}]}>+</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Info */}
        <View style={[styles.card, styles.infoCard, {backgroundColor: card}]}>
          <Text style={[styles.infoText, {color: text}]}>
            Built, tested &amp; deployed automatically via{' '}
            <Text style={{color: PURPLE, fontWeight: '600'}}>
              codemagic.yaml
            </Text>
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  container: {
    flex: 1,
    padding: 24,
    gap: 16,
    justifyContent: 'center',
  },
  card: {
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  counterCard: {
    paddingVertical: 32,
  },
  infoCard: {
    paddingVertical: 16,
  },
  rocket: {
    fontSize: 48,
    marginBottom: 8,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 15,
    fontWeight: '500',
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
    opacity: 0.6,
    marginBottom: 8,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  count: {
    fontSize: 72,
    fontWeight: '800',
    lineHeight: 80,
    marginBottom: 24,
  },
  buttons: {
    flexDirection: 'row',
    gap: 12,
  },
  btn: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
  btnSecondary: {},
  btnReset: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    width: 80,
    borderRadius: 28,
  },
  btnText: {
    fontSize: 22,
    fontWeight: '700',
    lineHeight: 26,
  },
  infoText: {
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 20,
  },
});

export default App;

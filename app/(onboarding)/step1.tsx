import { useRouter } from 'expo-router';
import { useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { colors } from '@/constants/colors';
import { Button } from '@/components/ui/Button';

const COUNTRIES = ['Türkiye', 'United States', 'Germany', 'United Kingdom', 'France', 'Netherlands', 'Other'];
const CURRENCIES = ['TRY', 'USD', 'EUR', 'GBP'];

export default function Step1Screen() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [country, setCountry] = useState('Türkiye');
  const [currency, setCurrency] = useState('TRY');

  function next() {
    if (!name.trim()) return;
    // Store in global state for submission at end
    useOnboardingStore.getState().set({ name: name.trim(), age: parseInt(age) || undefined, country, currency });
    router.push('/(onboarding)/step2');
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
      <View style={styles.progress}>
        <View style={[styles.dot, styles.dotActive]} />
        <View style={styles.dot} />
        <View style={styles.dot} />
        <View style={styles.dot} />
      </View>

      <Text style={styles.title}>Tell us about yourself</Text>
      <Text style={styles.subtitle}>Your personal coach needs to know you.</Text>

      <View style={styles.form}>
        <View style={styles.field}>
          <Text style={styles.label}>Full Name</Text>
          <TextInput
            style={styles.input}
            value={name}
            onChangeText={setName}
            placeholder="Your name"
            placeholderTextColor={colors.muted}
            autoCapitalize="words"
          />
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Age</Text>
          <TextInput
            style={styles.input}
            value={age}
            onChangeText={setAge}
            placeholder="25"
            placeholderTextColor={colors.muted}
            keyboardType="numeric"
            maxLength={3}
          />
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Country</Text>
          <View style={styles.pills}>
            {COUNTRIES.map(c => (
              <TouchableOpacity
                key={c}
                style={[styles.pill, country === c && styles.pillActive]}
                onPress={() => setCountry(c)}
              >
                <Text style={[styles.pillText, country === c && styles.pillTextActive]}>{c}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Currency</Text>
          <View style={styles.pills}>
            {CURRENCIES.map(c => (
              <TouchableOpacity
                key={c}
                style={[styles.pill, currency === c && styles.pillActive]}
                onPress={() => setCurrency(c)}
              >
                <Text style={[styles.pillText, currency === c && styles.pillTextActive]}>{c}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </View>

      <Button label="Continue" onPress={next} disabled={!name.trim()} style={styles.btn} />
    </ScrollView>
  );
}

// Minimal onboarding store (module-level, not Zustand)
let _state: Record<string, unknown> = {};
const useOnboardingStore = {
  getState: () => ({
    set: (data: Record<string, unknown>) => { _state = { ..._state, ...data }; },
    getData: () => _state,
  }),
};
export { useOnboardingStore };

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  content: { padding: 24, paddingTop: 72, gap: 24 },
  progress: { flexDirection: 'row', gap: 6 },
  dot: { width: 24, height: 3, borderRadius: 2, backgroundColor: colors.faint },
  dotActive: { backgroundColor: colors.green },
  title: { fontSize: 28, fontWeight: '700', color: colors.white },
  subtitle: { fontSize: 15, color: colors.dim, marginTop: -12 },
  form: { gap: 20 },
  field: { gap: 8 },
  label: { fontSize: 13, fontWeight: '600', color: colors.dim, letterSpacing: 0.5, textTransform: 'uppercase' },
  input: {
    height: 50,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.glass,
    paddingHorizontal: 16,
    color: colors.white,
    fontSize: 16,
  },
  pills: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  pill: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.glass,
  },
  pillActive: { borderColor: colors.green, backgroundColor: 'rgba(82,164,112,0.12)' },
  pillText: { fontSize: 14, color: colors.dim },
  pillTextActive: { color: colors.green, fontWeight: '600' },
  btn: { marginTop: 8 },
});

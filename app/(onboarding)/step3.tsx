import { useRouter } from 'expo-router';
import { useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { colors } from '@/constants/colors';
import { Button } from '@/components/ui/Button';
import { useOnboardingStore } from './step1';

const SOURCES = ['Salary', 'Freelance', 'Business', 'Investments', 'Multiple', 'Other'];

export default function Step3Screen() {
  const router = useRouter();
  const [income, setIncome] = useState('');
  const [source, setSource] = useState('Salary');

  function next() {
    useOnboardingStore.getState().set({
      monthlyIncome: income ? parseFloat(income.replace(/,/g, '')) : undefined,
      incomeSource: source,
    });
    router.push('/(onboarding)/step4');
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
      <View style={styles.progress}>
        <View style={[styles.dot, styles.dotDone]} />
        <View style={[styles.dot, styles.dotDone]} />
        <View style={[styles.dot, styles.dotActive]} />
        <View style={styles.dot} />
      </View>

      <Text style={styles.title}>Your income</Text>
      <Text style={styles.subtitle}>This helps calibrate your spending limits.</Text>

      <View style={styles.form}>
        <View style={styles.field}>
          <Text style={styles.label}>Monthly Net Income</Text>
          <TextInput
            style={styles.input}
            value={income}
            onChangeText={setIncome}
            placeholder="0"
            placeholderTextColor={colors.muted}
            keyboardType="numeric"
          />
          <Text style={styles.hint}>Enter after-tax amount. This stays private.</Text>
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Income Source</Text>
          <View style={styles.pills}>
            {SOURCES.map(s => (
              <TouchableOpacity
                key={s}
                style={[styles.pill, source === s && styles.pillActive]}
                onPress={() => setSource(s)}
              >
                <Text style={[styles.pillText, source === s && styles.pillTextActive]}>{s}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </View>

      <Button label="Continue" onPress={next} style={styles.btn} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  content: { padding: 24, paddingTop: 72, gap: 24 },
  progress: { flexDirection: 'row', gap: 6 },
  dot: { width: 24, height: 3, borderRadius: 2, backgroundColor: colors.faint },
  dotActive: { backgroundColor: colors.green },
  dotDone: { backgroundColor: colors.green },
  title: { fontSize: 28, fontWeight: '700', color: colors.white },
  subtitle: { fontSize: 15, color: colors.dim, marginTop: -12 },
  form: { gap: 20 },
  field: { gap: 8 },
  label: { fontSize: 13, fontWeight: '600', color: colors.dim, letterSpacing: 0.5, textTransform: 'uppercase' },
  hint: { fontSize: 12, color: colors.muted },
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

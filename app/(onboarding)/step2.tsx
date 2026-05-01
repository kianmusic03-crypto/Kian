import { useRouter } from 'expo-router';
import { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { colors } from '@/constants/colors';
import { Button } from '@/components/ui/Button';
import { useOnboardingStore } from './step1';

const GOALS = [
  { id: 'emergency_fund', label: 'Emergency Fund', description: 'Build a financial safety net' },
  { id: 'invest', label: 'Start Investing', description: 'Grow wealth through investments' },
  { id: 'debt_free', label: 'Become Debt Free', description: 'Eliminate all debts' },
  { id: 'save_house', label: 'Save for House', description: 'Purchase your own home' },
  { id: 'retire_early', label: 'Early Retirement', description: 'Achieve financial independence' },
  { id: 'education', label: 'Education Fund', description: 'Invest in yourself or family' },
];

export default function Step2Screen() {
  const router = useRouter();
  const [selected, setSelected] = useState('');

  function next() {
    if (!selected) return;
    useOnboardingStore.getState().set({ goal: selected });
    router.push('/(onboarding)/step3');
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.progress}>
        <View style={[styles.dot, styles.dotDone]} />
        <View style={[styles.dot, styles.dotActive]} />
        <View style={styles.dot} />
        <View style={styles.dot} />
      </View>

      <Text style={styles.title}>What's your main goal?</Text>
      <Text style={styles.subtitle}>Your coach will prioritize this above all else.</Text>

      <View style={styles.grid}>
        {GOALS.map(g => (
          <TouchableOpacity
            key={g.id}
            style={[styles.card, selected === g.id && styles.cardActive]}
            onPress={() => setSelected(g.id)}
            activeOpacity={0.75}
          >
            <Text style={[styles.cardTitle, selected === g.id && styles.cardTitleActive]}>{g.label}</Text>
            <Text style={styles.cardDesc}>{g.description}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <Button label="Continue" onPress={next} disabled={!selected} style={styles.btn} />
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
  grid: { gap: 10 },
  card: {
    padding: 16,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.glass,
    gap: 4,
  },
  cardActive: { borderColor: colors.green, backgroundColor: 'rgba(82,164,112,0.10)' },
  cardTitle: { fontSize: 16, fontWeight: '600', color: colors.white },
  cardTitleActive: { color: colors.green },
  cardDesc: { fontSize: 13, color: colors.dim },
  btn: { marginTop: 4 },
});

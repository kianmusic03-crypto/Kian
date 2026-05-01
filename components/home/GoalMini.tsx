import { StyleSheet, Text, View } from 'react-native';
import { colors } from '@/constants/colors';
import { GlassCard } from '@/components/ui/GlassCard';
import { ProgressBar } from '@/components/ui/ProgressBar';

interface Props {
  title: string;
  progress: number; // 0–1
}

export function GoalMini({ title, progress }: Props) {
  return (
    <GlassCard style={styles.card}>
      <Text style={styles.label}>Goal</Text>
      <Text style={styles.title} numberOfLines={1}>{title}</Text>
      <Text style={styles.pct}>{Math.round(progress * 100)}%</Text>
      <ProgressBar progress={progress} />
    </GlassCard>
  );
}

const styles = StyleSheet.create({
  card: { flex: 1, padding: 14, gap: 4 },
  label: { fontSize: 11, color: colors.muted, fontWeight: '600', textTransform: 'uppercase', letterSpacing: 0.5 },
  title: { fontSize: 14, fontWeight: '600', color: colors.white },
  pct: { fontSize: 20, fontWeight: '700', color: colors.green, marginTop: 2 },
});

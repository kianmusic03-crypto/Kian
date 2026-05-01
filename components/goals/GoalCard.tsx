import { StyleSheet, Text, View } from 'react-native';
import { colors } from '@/constants/colors';
import { GlassCard } from '@/components/ui/GlassCard';
import { ProgressBar } from '@/components/ui/ProgressBar';

export interface Goal {
  id: string;
  title: string;
  targetAmount: number;
  currentAmount: number;
  deadline?: string;
  category: string;
  aiNote?: string;
}

interface Props {
  goal: Goal;
  currency: string;
}

function fmt(n: number, currency: string) {
  const sym = currency === 'TRY' ? '₺' : currency === 'USD' ? '$' : currency === 'EUR' ? '€' : '£';
  return `${sym}${n.toLocaleString()}`;
}

export function GoalCard({ goal, currency }: Props) {
  const progress = goal.currentAmount / goal.targetAmount;
  const pct = Math.min(100, Math.round(progress * 100));

  return (
    <GlassCard style={styles.card}>
      <View style={styles.top}>
        <Text style={styles.category}>{goal.category}</Text>
        <Text style={styles.pct}>{pct}%</Text>
      </View>
      <Text style={styles.title}>{goal.title}</Text>
      <ProgressBar progress={Math.min(1, progress)} />
      <View style={styles.stats}>
        <View style={styles.stat}>
          <Text style={styles.statLabel}>Saved</Text>
          <Text style={styles.statValue}>{fmt(goal.currentAmount, currency)}</Text>
        </View>
        <View style={[styles.stat, styles.statRight]}>
          <Text style={styles.statLabel}>Target</Text>
          <Text style={styles.statValue}>{fmt(goal.targetAmount, currency)}</Text>
        </View>
      </View>
      {goal.aiNote && (
        <View style={styles.aiNote}>
          <View style={styles.pulse} />
          <Text style={styles.aiText}>{goal.aiNote}</Text>
        </View>
      )}
    </GlassCard>
  );
}

const styles = StyleSheet.create({
  card: { padding: 16, gap: 10 },
  top: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  category: { fontSize: 11, fontWeight: '600', color: colors.muted, textTransform: 'uppercase', letterSpacing: 0.5 },
  pct: { fontSize: 14, fontWeight: '700', color: colors.green },
  title: { fontSize: 18, fontWeight: '700', color: colors.white },
  stats: { flexDirection: 'row', marginTop: 4 },
  stat: { flex: 1, gap: 2 },
  statRight: { alignItems: 'flex-end' },
  statLabel: { fontSize: 11, color: colors.muted },
  statValue: { fontSize: 14, fontWeight: '600', color: colors.white },
  aiNote: {
    flexDirection: 'row',
    gap: 8,
    alignItems: 'flex-start',
    padding: 10,
    borderRadius: 8,
    backgroundColor: 'rgba(82,164,112,0.08)',
    borderWidth: 1,
    borderColor: 'rgba(82,164,112,0.15)',
  },
  pulse: { width: 6, height: 6, borderRadius: 3, backgroundColor: colors.green, marginTop: 5 },
  aiText: { flex: 1, fontSize: 12, color: colors.dim, lineHeight: 18 },
});

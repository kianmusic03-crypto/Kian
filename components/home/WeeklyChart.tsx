import { StyleSheet, Text, View } from 'react-native';
import { colors } from '@/constants/colors';
import { GlassCard } from '@/components/ui/GlassCard';
import { BarChart } from '@/components/ui/BarChart';

interface Props {
  amount: number;
  data: number[];
  currency: string;
}

function fmt(n: number, currency: string) {
  const sym = currency === 'TRY' ? '₺' : currency === 'USD' ? '$' : currency === 'EUR' ? '€' : '£';
  return `${sym}${n.toLocaleString()}`;
}

export function WeeklyChart({ amount, data, currency }: Props) {
  return (
    <GlassCard style={styles.card}>
      <Text style={styles.label}>This Week</Text>
      <Text style={styles.amount}>{fmt(amount, currency)}</Text>
      <View style={styles.chart}>
        <BarChart data={data} activeIndex={data.length - 1} height={44} />
      </View>
    </GlassCard>
  );
}

const styles = StyleSheet.create({
  card: { flex: 1, padding: 14, gap: 4 },
  label: { fontSize: 11, color: colors.muted, fontWeight: '600', textTransform: 'uppercase', letterSpacing: 0.5 },
  amount: { fontSize: 20, fontWeight: '700', color: colors.white },
  chart: { marginTop: 8 },
});

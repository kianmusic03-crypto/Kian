import { StyleSheet, Text, View } from 'react-native';
import { colors } from '@/constants/colors';
import { GlassCard } from '@/components/ui/GlassCard';

export interface SpendingRow {
  category: string;
  amount: number;
  changePercent: number;
}

interface Props {
  rows: SpendingRow[];
  currency: string;
}

function fmt(n: number, currency: string) {
  const sym = currency === 'TRY' ? '₺' : currency === 'USD' ? '$' : currency === 'EUR' ? '€' : '£';
  return `${sym}${n.toLocaleString()}`;
}

export function SpendingTable({ rows, currency }: Props) {
  return (
    <GlassCard style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.headerText}>Category</Text>
        <Text style={styles.headerText}>Amount</Text>
        <Text style={styles.headerText}>vs Last</Text>
      </View>
      {rows.map((row, i) => (
        <View key={row.category}>
          {i > 0 && <View style={styles.divider} />}
          <View style={styles.row}>
            <Text style={styles.category} numberOfLines={1}>{row.category}</Text>
            <Text style={styles.amount}>{fmt(row.amount, currency)}</Text>
            <Text style={[styles.change, { color: row.changePercent >= 0 ? colors.red : colors.green }]}>
              {row.changePercent >= 0 ? '+' : ''}{row.changePercent.toFixed(0)}%
            </Text>
          </View>
        </View>
      ))}
    </GlassCard>
  );
}

const styles = StyleSheet.create({
  card: { overflow: 'hidden' },
  header: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: colors.faint,
  },
  headerText: { fontSize: 11, fontWeight: '600', color: colors.muted, textTransform: 'uppercase', letterSpacing: 0.5, flex: 1 },
  row: { flexDirection: 'row', paddingHorizontal: 16, paddingVertical: 12 },
  divider: { height: 1, backgroundColor: colors.line },
  category: { flex: 1, fontSize: 14, color: colors.white },
  amount: { flex: 1, fontSize: 14, color: colors.dim },
  change: { flex: 1, fontSize: 13, fontWeight: '600', textAlign: 'right' },
});

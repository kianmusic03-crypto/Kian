import { StyleSheet, Text, View } from 'react-native';
import { colors } from '@/constants/colors';
import { GlassCard } from '@/components/ui/GlassCard';
import { Tag } from '@/components/ui/Tag';

interface Props {
  netWorth: number;
  changePercent: number;
  assets: number;
  debt: number;
  currency: string;
}

function fmt(n: number, currency: string) {
  return `${currency === 'TRY' ? '₺' : currency === 'USD' ? '$' : currency === 'EUR' ? '€' : '£'}${n.toLocaleString()}`;
}

export function NetWorthCard({ netWorth, changePercent, assets, debt, currency }: Props) {
  const isPositive = changePercent >= 0;
  return (
    <GlassCard style={styles.card}>
      <Text style={styles.label}>Net Worth</Text>
      <View style={styles.row}>
        <Text style={styles.amount}>{fmt(netWorth, currency)}</Text>
        <Tag
          label={`${isPositive ? '+' : ''}${changePercent.toFixed(1)}%`}
          variant={isPositive ? 'green' : 'red'}
        />
      </View>
      <Text style={styles.period}>this month</Text>
      <View style={styles.divider} />
      <View style={styles.grid}>
        <View style={styles.cell}>
          <Text style={styles.cellLabel}>Assets</Text>
          <Text style={styles.cellValue}>{fmt(assets, currency)}</Text>
        </View>
        <View style={[styles.cell, styles.cellRight]}>
          <Text style={styles.cellLabel}>Debt</Text>
          <Text style={[styles.cellValue, { color: colors.red }]}>{fmt(debt, currency)}</Text>
        </View>
      </View>
    </GlassCard>
  );
}

const styles = StyleSheet.create({
  card: { padding: 20, gap: 6 },
  label: { fontSize: 12, fontWeight: '600', color: colors.muted, letterSpacing: 0.8, textTransform: 'uppercase' },
  row: { flexDirection: 'row', alignItems: 'center', gap: 10, marginTop: 4 },
  amount: { fontSize: 34, fontWeight: '700', color: colors.white },
  period: { fontSize: 13, color: colors.muted },
  divider: { height: 1, backgroundColor: colors.line, marginVertical: 12 },
  grid: { flexDirection: 'row' },
  cell: { flex: 1, gap: 4 },
  cellRight: { borderLeftWidth: 1, borderLeftColor: colors.line, paddingLeft: 16 },
  cellLabel: { fontSize: 12, color: colors.muted },
  cellValue: { fontSize: 16, fontWeight: '600', color: colors.white },
});

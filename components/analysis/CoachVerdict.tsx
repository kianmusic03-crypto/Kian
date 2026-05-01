import { StyleSheet, Text, View } from 'react-native';
import { colors } from '@/constants/colors';
import { GlassCard } from '@/components/ui/GlassCard';

interface Props {
  message: string;
  warnings: string[];
  priority: string;
}

export function CoachVerdict({ message, warnings, priority }: Props) {
  return (
    <GlassCard style={styles.card}>
      <View style={styles.header}>
        <View style={styles.pulse} />
        <Text style={styles.meta}>Coach Analysis</Text>
      </View>
      <Text style={styles.message}>{message}</Text>
      {warnings.length > 0 && (
        <View style={styles.warnings}>
          {warnings.map((w, i) => (
            <View key={i} style={styles.warningRow}>
              <View style={styles.bullet} />
              <Text style={styles.warningText}>{w}</Text>
            </View>
          ))}
        </View>
      )}
      <View style={styles.priorityRow}>
        <Text style={styles.priorityLabel}>Priority: </Text>
        <Text style={styles.priorityValue}>{priority.replace('_', ' ')}</Text>
      </View>
    </GlassCard>
  );
}

const styles = StyleSheet.create({
  card: { padding: 16, gap: 12 },
  header: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  pulse: { width: 8, height: 8, borderRadius: 4, backgroundColor: colors.green },
  meta: { fontSize: 12, color: colors.muted, fontWeight: '600', textTransform: 'uppercase', letterSpacing: 0.5 },
  message: { fontSize: 15, color: colors.white, lineHeight: 22 },
  warnings: { gap: 6 },
  warningRow: { flexDirection: 'row', gap: 8, alignItems: 'flex-start' },
  bullet: { width: 4, height: 4, borderRadius: 2, backgroundColor: colors.red, marginTop: 8 },
  warningText: { flex: 1, fontSize: 13, color: colors.dim, lineHeight: 18 },
  priorityRow: { flexDirection: 'row', alignItems: 'center', paddingTop: 4, borderTopWidth: 1, borderTopColor: colors.line },
  priorityLabel: { fontSize: 12, color: colors.muted },
  priorityValue: { fontSize: 12, color: colors.green, fontWeight: '600', textTransform: 'capitalize' },
});

import { StyleSheet, Text, View } from 'react-native';
import { colors } from '@/constants/colors';
import { GlassCard } from '@/components/ui/GlassCard';

interface Props {
  message: string;
  time?: string;
}

export function CoachMessage({ message, time }: Props) {
  const displayTime = time ?? new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' });
  return (
    <GlassCard style={styles.card}>
      <View style={styles.header}>
        <View style={styles.pulse} />
        <Text style={styles.meta}>Coach · Today {displayTime}</Text>
      </View>
      <Text style={styles.message}>{message}</Text>
    </GlassCard>
  );
}

const styles = StyleSheet.create({
  card: { padding: 16, gap: 10 },
  header: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  pulse: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.green,
  },
  meta: { fontSize: 12, color: colors.muted, fontWeight: '500' },
  message: { fontSize: 14, color: colors.dim, lineHeight: 20 },
});

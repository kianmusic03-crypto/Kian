import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { colors } from '@/constants/colors';
import { GlassCard } from '@/components/ui/GlassCard';
import { CheckIcon, AlertIcon } from '@/components/ui/icons';

interface Task {
  id: string;
  label: string;
  done: boolean;
  urgent?: boolean;
}

interface Props {
  tasks: Task[];
  onTaskPress?: (id: string) => void;
}

export function TaskList({ tasks, onTaskPress }: Props) {
  return (
    <GlassCard style={styles.card}>
      {tasks.map((task, i) => (
        <View key={task.id}>
          {i > 0 && <View style={styles.divider} />}
          <TouchableOpacity
            style={styles.row}
            onPress={() => onTaskPress?.(task.id)}
            activeOpacity={0.7}
          >
            <View style={[styles.check, task.done && styles.checkDone]}>
              {task.done && <CheckIcon color={colors.green} size={12} />}
            </View>
            <Text style={[styles.label, task.done && styles.labelDone]} numberOfLines={1}>
              {task.label}
            </Text>
            {task.urgent && !task.done && (
              <AlertIcon color={colors.red} size={14} />
            )}
          </TouchableOpacity>
        </View>
      ))}
    </GlassCard>
  );
}

const styles = StyleSheet.create({
  card: { padding: 4 },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 12,
    paddingHorizontal: 14,
  },
  check: {
    width: 20,
    height: 20,
    borderRadius: 6,
    borderWidth: 1.5,
    borderColor: colors.line,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkDone: { borderColor: colors.green, backgroundColor: 'rgba(82,164,112,0.12)' },
  label: { flex: 1, fontSize: 14, color: colors.dim },
  labelDone: { color: colors.muted, textDecorationLine: 'line-through' },
  divider: { height: 1, backgroundColor: colors.line, marginHorizontal: 14 },
});

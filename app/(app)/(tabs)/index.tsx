import { SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useEffect, useState } from 'react';
import { colors } from '@/constants/colors';
import { useStore } from '@/lib/store';
import { api } from '@/lib/api';
import { NetWorthCard } from '@/components/home/NetWorthCard';
import { CoachMessage } from '@/components/home/CoachMessage';
import { WeeklyChart } from '@/components/home/WeeklyChart';
import { GoalMini } from '@/components/home/GoalMini';
import { TaskList } from '@/components/home/TaskList';
import { BellIcon } from '@/components/ui/icons';

interface HomeData {
  netWorth: number;
  changePercent: number;
  assets: number;
  debt: number;
  coachMessage: string;
  weeklySpend: number;
  weeklyChart: number[];
  goalTitle: string;
  goalProgress: number;
  tasks: Array<{ id: string; label: string; done: boolean; urgent: boolean }>;
}

const DEFAULT_DATA: HomeData = {
  netWorth: 247840,
  changePercent: 4.2,
  assets: 312500,
  debt: 64660,
  coachMessage: 'Upload your first bank statement to get a personalized spending analysis and savings plan.',
  weeklySpend: 3840,
  weeklyChart: [2100, 3200, 1800, 2900, 3100, 2600, 3840],
  goalTitle: 'Emergency Fund',
  goalProgress: 0.42,
  tasks: [
    { id: '1', label: 'Upload weekly statement', done: false, urgent: true },
    { id: '2', label: 'Open investment account', done: false, urgent: true },
    { id: '3', label: "Read today's book", done: false, urgent: false },
  ],
};

function getGreeting() {
  const h = new Date().getHours();
  if (h < 12) return 'Good morning';
  if (h < 17) return 'Good afternoon';
  return 'Good evening';
}

export default function HomeScreen() {
  const profile = useStore(s => s.profile);
  const [data, setData] = useState<HomeData>(DEFAULT_DATA);

  useEffect(() => {
    api.get<HomeData>('/api/home').then(setData).catch(() => {});
  }, []);

  const currency = profile?.currency ?? 'TRY';
  const firstName = profile?.name?.split(' ')[0] ?? 'there';

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.greeting}>{getGreeting()}, {firstName}</Text>
          <View style={styles.headerRight}>
            <TouchableOpacity style={styles.iconBtn}>
              <BellIcon color={colors.dim} size={20} />
            </TouchableOpacity>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>{firstName[0].toUpperCase()}</Text>
            </View>
          </View>
        </View>

        {/* Net Worth */}
        <NetWorthCard
          netWorth={data.netWorth}
          changePercent={data.changePercent}
          assets={data.assets}
          debt={data.debt}
          currency={currency}
        />

        {/* Coach Message */}
        <CoachMessage message={data.coachMessage} />

        {/* 2-column grid */}
        <View style={styles.grid}>
          <WeeklyChart amount={data.weeklySpend} data={data.weeklyChart} currency={currency} />
          <GoalMini title={data.goalTitle} progress={data.goalProgress} />
        </View>

        {/* Task List */}
        <TaskList tasks={data.tasks} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg },
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 12,
    gap: 12,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  greeting: { fontSize: 18, fontWeight: '600', color: colors.white },
  headerRight: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  iconBtn: { padding: 4 },
  avatar: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: colors.green,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { fontSize: 14, fontWeight: '700', color: '#fff' },
  grid: { flexDirection: 'row', gap: 10 },
});

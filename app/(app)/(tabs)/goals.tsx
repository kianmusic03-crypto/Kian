import { SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useEffect, useState } from 'react';
import { colors } from '@/constants/colors';
import { useStore } from '@/lib/store';
import { api } from '@/lib/api';
import { GoalCard, type Goal } from '@/components/goals/GoalCard';
import { AddGoalModal } from '@/components/goals/AddGoalModal';
import { PlusIcon } from '@/components/ui/icons';

const DEMO_GOALS: Goal[] = [
  {
    id: '1',
    title: 'Emergency Fund',
    targetAmount: 100000,
    currentAmount: 42000,
    category: 'Emergency Fund',
    aiNote: 'At your current pace, you will reach this goal in 8 months. Increase monthly savings by ₺500 to hit it in 6.',
  },
  {
    id: '2',
    title: 'Investment Portfolio',
    targetAmount: 500000,
    currentAmount: 87500,
    deadline: '2027-12-31',
    category: 'Investment',
    aiNote: 'Start allocating 15% of income to index funds. Compound growth at 12% annually gets you there by 2027.',
  },
];

export default function GoalsScreen() {
  const profile = useStore(s => s.profile);
  const [goals, setGoals] = useState<Goal[]>(DEMO_GOALS);
  const [showAdd, setShowAdd] = useState(false);
  const [saving, setSaving] = useState(false);

  const currency = profile?.currency ?? 'TRY';
  const isPremium = profile?.isPremium ?? false;
  const maxGoals = isPremium ? Infinity : 2;

  useEffect(() => {
    api.get<Goal[]>('/api/goals').then(setGoals).catch(() => {});
  }, []);

  async function handleSave(goal: { title: string; targetAmount: number; deadline?: string; category: string }) {
    setSaving(true);
    try {
      const created = await api.post<Goal>('/api/goals', goal);
      setGoals(g => [...g, created]);
      setShowAdd(false);
    } catch {
      setShowAdd(false);
    } finally {
      setSaving(false);
    }
  }

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.screenTitle}>Goals</Text>
          {goals.length < maxGoals && (
            <TouchableOpacity style={styles.addBtn} onPress={() => setShowAdd(true)} activeOpacity={0.8}>
              <PlusIcon color={colors.green} size={18} />
              <Text style={styles.addLabel}>Add Goal</Text>
            </TouchableOpacity>
          )}
        </View>

        {goals.length === 0 ? (
          <View style={styles.empty}>
            <Text style={styles.emptyText}>No goals yet. Add your first financial goal.</Text>
          </View>
        ) : (
          <View style={styles.goalList}>
            {goals.slice(0, maxGoals).map(g => (
              <GoalCard key={g.id} goal={g} currency={currency} />
            ))}
          </View>
        )}

        {!isPremium && goals.length >= 2 && (
          <View style={styles.premiumBanner}>
            <Text style={styles.premiumText}>Upgrade to Premium for unlimited goals + AI coaching on each.</Text>
          </View>
        )}
      </View>

      <AddGoalModal visible={showAdd} onClose={() => setShowAdd(false)} onSave={handleSave} loading={saving} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg },
  container: { flex: 1, padding: 20, gap: 16 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  screenTitle: { fontSize: 22, fontWeight: '700', color: colors.white },
  addBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(82,164,112,0.4)',
    backgroundColor: 'rgba(82,164,112,0.08)',
  },
  addLabel: { fontSize: 14, color: colors.green, fontWeight: '600' },
  goalList: { gap: 12 },
  empty: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  emptyText: { fontSize: 14, color: colors.muted, textAlign: 'center' },
  premiumBanner: {
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(239,238,234,0.12)',
    backgroundColor: colors.glass,
  },
  premiumText: { fontSize: 13, color: colors.dim, textAlign: 'center', lineHeight: 18 },
});

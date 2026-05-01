import { FlatList, SafeAreaView, StyleSheet, Switch, Text, View } from 'react-native';
import { useEffect, useState } from 'react';
import { colors } from '@/constants/colors';
import { api } from '@/lib/api';
import { GlassCard } from '@/components/ui/GlassCard';

interface AdminUser {
  id: string;
  email: string;
  name?: string;
  country?: string;
  isPremium: boolean;
  createdAt: string;
}

export default function AdminUsersScreen() {
  const [users, setUsers] = useState<AdminUser[]>([]);

  useEffect(() => {
    api.get<AdminUser[]>('/api/admin/users').then(setUsers).catch(() => {});
  }, []);

  async function togglePremium(user: AdminUser) {
    const updated = { ...user, isPremium: !user.isPremium };
    setUsers(us => us.map(u => u.id === user.id ? updated : u));
    await api.put(`/api/admin/users/${user.id}`, { isPremium: updated.isPremium }).catch(() => {
      setUsers(us => us.map(u => u.id === user.id ? user : u));
    });
  }

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <Text style={styles.title}>Users</Text>
        <Text style={styles.count}>{users.length} total</Text>
      </View>

      <FlatList
        data={users}
        keyExtractor={u => u.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <GlassCard style={styles.userRow}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>{(item.name?.[0] ?? item.email[0]).toUpperCase()}</Text>
            </View>
            <View style={styles.info}>
              <Text style={styles.name}>{item.name ?? '—'}</Text>
              <Text style={styles.email}>{item.email}</Text>
              <Text style={styles.meta}>{item.country ?? 'Unknown'} · Joined {new Date(item.createdAt).toLocaleDateString()}</Text>
            </View>
            <View style={styles.right}>
              <Text style={styles.premiumLabel}>Premium</Text>
              <Switch
                value={item.isPremium}
                onValueChange={() => togglePremium(item)}
                trackColor={{ true: colors.green, false: colors.glass }}
              />
            </View>
          </GlassCard>
        )}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyText}>No users yet.</Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 20, paddingTop: 24 },
  title: { fontSize: 24, fontWeight: '700', color: colors.white },
  count: { fontSize: 14, color: colors.muted },
  list: { padding: 20, gap: 10 },
  userRow: { flexDirection: 'row', alignItems: 'center', padding: 14, gap: 12 },
  avatar: { width: 40, height: 40, borderRadius: 20, backgroundColor: colors.green, alignItems: 'center', justifyContent: 'center' },
  avatarText: { fontSize: 16, fontWeight: '700', color: '#fff' },
  info: { flex: 1 },
  name: { fontSize: 15, fontWeight: '600', color: colors.white },
  email: { fontSize: 12, color: colors.muted, marginTop: 1 },
  meta: { fontSize: 11, color: colors.muted, marginTop: 2 },
  right: { alignItems: 'center', gap: 4 },
  premiumLabel: { fontSize: 10, color: colors.muted },
  empty: { alignItems: 'center', padding: 40 },
  emptyText: { fontSize: 14, color: colors.muted },
});

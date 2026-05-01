import { Alert, SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { colors } from '@/constants/colors';
import { useStore } from '@/lib/store';
import { supabase } from '@/lib/supabase';
import { ChevronRightIcon, StarIcon } from '@/components/ui/icons';
import { GlassCard } from '@/components/ui/GlassCard';

interface SettingItem {
  label: string;
  value?: string;
  onPress: () => void;
  danger?: boolean;
}

export default function ProfileScreen() {
  const profile = useStore(s => s.profile);
  const user = useStore(s => s.user);

  const name = profile?.name ?? user?.email?.split('@')[0] ?? 'User';
  const email = user?.email ?? '';
  const isPremium = profile?.isPremium ?? false;

  async function signOut() {
    Alert.alert('Sign Out', 'Are you sure you want to sign out?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Sign Out', style: 'destructive', onPress: async () => {
          await supabase.auth.signOut();
          useStore.getState().reset();
        },
      },
    ]);
  }

  const settings: SettingItem[] = [
    { label: 'Language', value: profile?.language === 'tr' ? 'Turkish' : 'English', onPress: () => {} },
    { label: 'Currency', value: profile?.currency ?? 'TRY', onPress: () => {} },
    { label: 'Notifications', onPress: () => {} },
    { label: 'Privacy Policy', onPress: () => {} },
    { label: 'Terms of Service', onPress: () => {} },
    { label: 'Sign Out', onPress: signOut, danger: true },
  ];

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView style={styles.scroll} contentContainerStyle={styles.container} bounces={false}>
        <Text style={styles.screenTitle}>Profile</Text>

        {/* Avatar + Info */}
        <View style={styles.avatarSection}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{name[0].toUpperCase()}</Text>
          </View>
          <View style={styles.info}>
            <Text style={styles.name}>{name}</Text>
            <Text style={styles.email}>{email}</Text>
          </View>
          {isPremium && (
            <View style={styles.premiumBadge}>
              <StarIcon color="#FFD700" size={12} />
              <Text style={styles.premiumLabel}>Premium</Text>
            </View>
          )}
        </View>

        {/* Stats */}
        <GlassCard style={styles.statsCard}>
          <View style={styles.stat}>
            <Text style={styles.statValue}>{profile?.country ?? '—'}</Text>
            <Text style={styles.statLabel}>Country</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.stat}>
            <Text style={styles.statValue}>{profile?.goal?.replace('_', ' ') ?? '—'}</Text>
            <Text style={styles.statLabel}>Goal</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.stat}>
            <Text style={styles.statValue}>{profile?.currency ?? 'TRY'}</Text>
            <Text style={styles.statLabel}>Currency</Text>
          </View>
        </GlassCard>

        {!isPremium && (
          <TouchableOpacity style={styles.upgradeBanner} activeOpacity={0.8}>
            <View style={styles.upgradeLeft}>
              <StarIcon color="#FFD700" size={16} />
              <View>
                <Text style={styles.upgradeTitle}>Upgrade to Premium</Text>
                <Text style={styles.upgradeDesc}>PDF upload, full AI coach, all books, unlimited goals</Text>
              </View>
            </View>
            <ChevronRightIcon color={colors.dim} size={16} />
          </TouchableOpacity>
        )}

        {/* Settings */}
        <GlassCard style={styles.settingsList}>
          {settings.map((item, i) => (
            <View key={item.label}>
              {i > 0 && <View style={styles.divider} />}
              <TouchableOpacity style={styles.settingRow} onPress={item.onPress} activeOpacity={0.7}>
                <Text style={[styles.settingLabel, item.danger && { color: colors.red }]}>{item.label}</Text>
                <View style={styles.settingRight}>
                  {item.value && <Text style={styles.settingValue}>{item.value}</Text>}
                  <ChevronRightIcon color={colors.muted} size={14} />
                </View>
              </TouchableOpacity>
            </View>
          ))}
        </GlassCard>

        <Text style={styles.slogan}>Start your journey to millions today.</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg },
  scroll: { flex: 1 },
  container: { padding: 20, gap: 16, paddingBottom: 40 },
  screenTitle: { fontSize: 22, fontWeight: '700', color: colors.white },
  avatarSection: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.green,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { fontSize: 22, fontWeight: '700', color: '#fff' },
  info: { flex: 1 },
  name: { fontSize: 18, fontWeight: '700', color: colors.white },
  email: { fontSize: 13, color: colors.muted, marginTop: 2 },
  premiumBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 12,
    backgroundColor: 'rgba(255,215,0,0.12)',
    borderWidth: 1,
    borderColor: 'rgba(255,215,0,0.2)',
  },
  premiumLabel: { fontSize: 12, fontWeight: '700', color: '#FFD700' },
  statsCard: { flexDirection: 'row', padding: 16 },
  stat: { flex: 1, alignItems: 'center', gap: 2 },
  statValue: { fontSize: 15, fontWeight: '700', color: colors.white, textTransform: 'capitalize' },
  statLabel: { fontSize: 11, color: colors.muted },
  statDivider: { width: 1, backgroundColor: colors.line },
  upgradeBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: 'rgba(255,215,0,0.2)',
    backgroundColor: 'rgba(255,215,0,0.06)',
  },
  upgradeLeft: { flexDirection: 'row', gap: 10, alignItems: 'flex-start', flex: 1 },
  upgradeTitle: { fontSize: 15, fontWeight: '700', color: colors.white, marginBottom: 2 },
  upgradeDesc: { fontSize: 12, color: colors.dim, lineHeight: 16 },
  settingsList: { overflow: 'hidden' },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  settingLabel: { fontSize: 15, color: colors.white },
  settingRight: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  settingValue: { fontSize: 14, color: colors.muted },
  divider: { height: 1, backgroundColor: colors.line, marginHorizontal: 16 },
  slogan: { textAlign: 'center', fontSize: 13, color: colors.muted, marginTop: 8 },
});

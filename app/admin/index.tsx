import { useRouter } from 'expo-router';
import { SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { colors } from '@/constants/colors';
import { GlassCard } from '@/components/ui/GlassCard';
import { ChevronRightIcon } from '@/components/ui/icons';

const MENU = [
  { label: 'Coach Training', desc: 'Configure AI coach tone and instructions', href: '/admin/coach' },
  { label: 'E-Books', desc: 'Add, edit, and delete books', href: '/admin/ebooks' },
  { label: 'Users', desc: 'Manage users and premium access', href: '/admin/users' },
];

export default function AdminDashboard() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Admin Panel</Text>
        <Text style={styles.subtitle}>KARPAY Management Dashboard</Text>

        <View style={styles.menu}>
          {MENU.map(item => (
            <TouchableOpacity key={item.label} onPress={() => router.push(item.href as any)} activeOpacity={0.8}>
              <GlassCard style={styles.card}>
                <View style={styles.cardContent}>
                  <View style={styles.cardText}>
                    <Text style={styles.cardTitle}>{item.label}</Text>
                    <Text style={styles.cardDesc}>{item.desc}</Text>
                  </View>
                  <ChevronRightIcon color={colors.muted} size={16} />
                </View>
              </GlassCard>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg },
  container: { padding: 24, gap: 8 },
  title: { fontSize: 28, fontWeight: '700', color: colors.white, letterSpacing: 1 },
  subtitle: { fontSize: 14, color: colors.muted, marginBottom: 16 },
  menu: { gap: 10 },
  card: { padding: 18 },
  cardContent: { flexDirection: 'row', alignItems: 'center' },
  cardText: { flex: 1, gap: 4 },
  cardTitle: { fontSize: 16, fontWeight: '600', color: colors.white },
  cardDesc: { fontSize: 13, color: colors.dim },
});

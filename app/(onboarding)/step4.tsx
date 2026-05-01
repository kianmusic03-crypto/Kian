import { Redirect, useRouter } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors } from '@/constants/colors';
import { Button } from '@/components/ui/Button';
import { UploadIcon } from '@/components/ui/icons';
import { api } from '@/lib/api';
import { useStore } from '@/lib/store';
import { useOnboardingStore } from './step1';

export default function Step4Screen() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  async function finish(skip = false) {
    setLoading(true);
    try {
      const data = useOnboardingStore.getState().getData();
      await api.post('/api/auth/profile', data);
      useStore.getState().setIsOnboarded(true);
      setDone(true);
    } catch (err) {
      console.error('Profile save error:', err);
    } finally {
      setLoading(false);
    }
  }

  if (done) return <Redirect href="/(app)/(tabs)" />;

  return (
    <View style={styles.container}>
      <View style={styles.progress}>
        <View style={[styles.dot, styles.dotDone]} />
        <View style={[styles.dot, styles.dotDone]} />
        <View style={[styles.dot, styles.dotDone]} />
        <View style={[styles.dot, styles.dotActive]} />
      </View>

      <View style={styles.hero}>
        <View style={styles.iconWrap}>
          <UploadIcon color={colors.green} size={40} />
        </View>
        <Text style={styles.title}>Upload your first statement</Text>
        <Text style={styles.subtitle}>
          PDF or Excel bank/credit card statement. Your AI coach will analyze spending and give you a personalized plan.
        </Text>
        <Text style={styles.hint}>
          Premium feature — you can skip for now and upload later from the Analysis tab.
        </Text>
      </View>

      <View style={styles.actions}>
        <Button
          label="Upload Statement"
          onPress={() => finish(false)}
          loading={loading}
          style={styles.btn}
        />
        <Button
          label="Skip for now"
          onPress={() => finish(true)}
          variant="ghost"
          loading={loading}
          style={styles.btn}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg, padding: 24, paddingTop: 72 },
  progress: { flexDirection: 'row', gap: 6 },
  dotDone: { width: 24, height: 3, borderRadius: 2, backgroundColor: colors.green },
  dot: { width: 24, height: 3, borderRadius: 2, backgroundColor: colors.faint },
  dotActive: { backgroundColor: colors.green },
  hero: { flex: 1, justifyContent: 'center', gap: 16, paddingBottom: 40 },
  iconWrap: {
    width: 72,
    height: 72,
    borderRadius: 20,
    backgroundColor: 'rgba(82,164,112,0.12)',
    borderWidth: 1,
    borderColor: 'rgba(82,164,112,0.25)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: { fontSize: 28, fontWeight: '700', color: colors.white },
  subtitle: { fontSize: 15, color: colors.dim, lineHeight: 22 },
  hint: { fontSize: 13, color: colors.muted, lineHeight: 18 },
  actions: { gap: 10 },
  btn: {},
});

import { StyleSheet, Text, View } from 'react-native';
import * as WebBrowser from 'expo-web-browser';
import { makeRedirectUri } from 'expo-linking';
import { useState } from 'react';
import { colors } from '@/constants/colors';
import { supabase } from '@/lib/supabase';
import { Button } from '@/components/ui/Button';
import { GoogleIcon } from '@/components/ui/icons';

WebBrowser.maybeCompleteAuthSession();

export default function WelcomeScreen() {
  const [loading, setLoading] = useState(false);

  async function signInWithGoogle() {
    setLoading(true);
    try {
      const redirectTo = makeRedirectUri({ path: '/(auth)/callback' });
      const { data, error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: { redirectTo, skipBrowserRedirect: true },
      });
      if (error) throw error;
      if (data?.url) {
        const result = await WebBrowser.openAuthSessionAsync(data.url, redirectTo);
        if (result.type === 'success' && result.url) {
          const url = new URL(result.url);
          const code = url.searchParams.get('code');
          if (code) {
            await supabase.auth.exchangeCodeForSession(code);
          }
        }
      }
    } catch (err) {
      console.error('Google sign in error:', err);
    } finally {
      setLoading(false);
    }
  }

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title}>KARPAY</Text>
          <Text style={styles.subtitle}>Start your journey to millions today.</Text>
        </View>

        <View style={styles.bottom}>
          <Button
            label="Continue with Google"
            onPress={signInWithGoogle}
            loading={loading}
            icon={<GoogleIcon size={18} />}
            style={styles.googleBtn}
          />
          <Text style={styles.terms}>
            By continuing you agree to our Terms of Service and Privacy Policy.
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 120,
    paddingBottom: 48,
    justifyContent: 'space-between',
  },
  header: { gap: 12 },
  title: {
    fontSize: 42,
    fontWeight: '700',
    color: colors.white,
    letterSpacing: 4,
  },
  subtitle: {
    fontSize: 17,
    color: colors.dim,
    lineHeight: 24,
  },
  bottom: { gap: 16 },
  googleBtn: { backgroundColor: colors.white },
  terms: {
    fontSize: 12,
    color: colors.muted,
    textAlign: 'center',
    lineHeight: 18,
  },
});

import { Redirect, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { colors } from '@/constants/colors';
import { supabase } from '@/lib/supabase';
import { useStore } from '@/lib/store';
import { api } from '@/lib/api';

export default function CallbackScreen() {
  const params = useLocalSearchParams<{ code?: string }>();
  const [done, setDone] = useState(false);
  const [isOnboarded, setIsOnboarded] = useState(false);

  useEffect(() => {
    async function handle() {
      if (params.code) {
        try {
          await supabase.auth.exchangeCodeForSession(params.code);
          const { data: { session } } = await supabase.auth.getSession();
          if (session?.user) {
            useStore.getState().setUser(session.user);
            try {
              const profile = await api.get<import('@/lib/store').UserProfile>('/api/auth/profile');
              useStore.getState().setProfile(profile);
              const onboarded = !!profile?.name;
              useStore.getState().setIsOnboarded(onboarded);
              setIsOnboarded(onboarded);
            } catch {
              setIsOnboarded(false);
            }
          }
        } catch (err) {
          console.error('Callback error:', err);
        }
      }
      setDone(true);
    }
    handle();
  }, [params.code]);

  if (!done) {
    return (
      <View style={{ flex: 1, backgroundColor: colors.bg, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator color={colors.green} />
      </View>
    );
  }

  if (isOnboarded) {
    return <Redirect href="/(app)/(tabs)" />;
  }
  return <Redirect href="/(onboarding)/step1" />;
}

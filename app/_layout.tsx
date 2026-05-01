import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { colors } from '@/constants/colors';
import { supabase } from '@/lib/supabase';
import { useStore } from '@/lib/store';
import { api } from '@/lib/api';

export default function RootLayout() {
  const setUser = (u: import('@supabase/supabase-js').User | null) => useStore.getState().setUser(u);
  const setProfile = (p: import('@/lib/store').UserProfile | null) => useStore.getState().setProfile(p);
  const setIsOnboarded = (v: boolean) => useStore.getState().setIsOnboarded(v);
  const setLoading = (v: boolean) => useStore.getState().setLoading(v);

  useEffect(() => {
    supabase.auth.getSession().then(async ({ data: { session } }) => {
      if (session?.user) {
        setUser(session.user);
        try {
          const profile = await api.get<import('@/lib/store').UserProfile>('/api/auth/profile');
          setProfile(profile);
          setIsOnboarded(!!profile?.name);
        } catch {
          setIsOnboarded(false);
        }
      }
      setLoading(false);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, session) => {
      if (session?.user) {
        setUser(session.user);
        try {
          const profile = await api.get<import('@/lib/store').UserProfile>('/api/auth/profile');
          setProfile(profile);
          setIsOnboarded(!!profile?.name);
        } catch {
          setIsOnboarded(false);
        }
      } else {
        useStore.getState().reset();
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  return (
    <GestureHandlerRootView style={{ flex: 1, backgroundColor: colors.bg }}>
      <StatusBar style="light" />
      <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.bg } }} />
    </GestureHandlerRootView>
  );
}

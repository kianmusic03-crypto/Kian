import { Redirect } from 'expo-router';
import { ActivityIndicator, View } from 'react-native';
import { colors } from '@/constants/colors';
import { useStore } from '@/lib/store';

export default function Index() {
  const isLoading = useStore(s => s.isLoading);
  const user = useStore(s => s.user);
  const isOnboarded = useStore(s => s.isOnboarded);

  if (isLoading) {
    return (
      <View style={{ flex: 1, backgroundColor: colors.bg, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator color={colors.green} />
      </View>
    );
  }

  if (!user) return <Redirect href="/(auth)/welcome" />;
  if (!isOnboarded) return <Redirect href="/(onboarding)/step1" />;
  return <Redirect href="/(app)/(tabs)" />;
}

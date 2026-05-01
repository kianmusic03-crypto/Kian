import { Tabs } from 'expo-router';
import { Platform, StyleSheet, View } from 'react-native';
import { colors } from '@/constants/colors';
import {
  HomeIcon,
  AnalysisIcon,
  GoalsIcon,
  LibraryIcon,
  ProfileIcon,
} from '@/components/ui/icons';

// Static icon components — NO useStore in this file
const TabHomeIcon = ({ color }: { color: string }) => <HomeIcon color={color} size={22} />;
const TabAnalysisIcon = ({ color }: { color: string }) => <AnalysisIcon color={color} size={22} />;
const TabGoalsIcon = ({ color }: { color: string }) => <GoalsIcon color={color} size={22} />;
const TabLibraryIcon = ({ color }: { color: string }) => <LibraryIcon color={color} size={22} />;
const TabProfileIcon = ({ color }: { color: string }) => <ProfileIcon color={color} size={22} />;

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: styles.tabBar,
        tabBarActiveTintColor: colors.white,
        tabBarInactiveTintColor: colors.muted,
        tabBarLabelStyle: styles.label,
        tabBarBackground: () => <View style={styles.tabBg} />,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{ title: 'Home', tabBarIcon: TabHomeIcon }}
      />
      <Tabs.Screen
        name="analysis"
        options={{ title: 'Analysis', tabBarIcon: TabAnalysisIcon }}
      />
      <Tabs.Screen
        name="goals"
        options={{ title: 'Goals', tabBarIcon: TabGoalsIcon }}
      />
      <Tabs.Screen
        name="library"
        options={{ title: 'Library', tabBarIcon: TabLibraryIcon }}
      />
      <Tabs.Screen
        name="profile"
        options={{ title: 'Profile', tabBarIcon: TabProfileIcon }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    height: 68,
    borderTopWidth: 1,
    borderTopColor: colors.line,
    backgroundColor: 'transparent',
    elevation: 0,
    paddingBottom: Platform.OS === 'ios' ? 12 : 8,
    paddingTop: 8,
  },
  tabBg: {
    flex: 1,
    backgroundColor: 'rgba(8,14,10,0.95)',
  },
  label: {
    fontSize: 10,
    fontWeight: '500',
    marginTop: 2,
  },
});

import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: false,
    shouldSetBadge: false,
  }),
});

const DAILY_CYCLE = [
  { type: 'upload',     tr: 'Bu haftanın ekstresini yükle',  en: "Upload this week's statement" },
  { type: 'read',       tr: 'Bugünkü kitabı oku',            en: "Read today's book" },
  { type: 'check',      tr: 'Aboneliklerini gözden geçir',   en: "Review your subscriptions" },
  { type: 'goal',       tr: 'Hedef ilerlemenı güncelle',     en: "Update your goal progress" },
  { type: 'upload',     tr: 'Haftalık ekstreyi yükle',       en: "Upload weekly statement" },
  { type: 'read',       tr: 'Bugünkü kitabı oku',            en: "Read today's book" },
  { type: 'motivation', tr: 'Servet sessizce inşa edilir.',  en: "Wealth is built quietly." },
];

export async function registerForPushNotifications(): Promise<string | null> {
  if (Platform.OS === 'web') return null;

  const { status: existing } = await Notifications.getPermissionsAsync();
  let finalStatus = existing;

  if (existing !== 'granted') {
    const { status } = await Notifications.requestPermissionsAsync();
    finalStatus = status;
  }

  if (finalStatus !== 'granted') return null;

  const token = await Notifications.getExpoPushTokenAsync({
    projectId: process.env.EXPO_PUBLIC_PROJECT_ID,
  });

  return token.data;
}

export async function scheduleDailyNotification(language: 'tr' | 'en' = 'tr') {
  if (Platform.OS === 'web') return;

  await Notifications.cancelAllScheduledNotificationsAsync();

  const dayIndex = new Date().getDay() % DAILY_CYCLE.length;
  const item = DAILY_CYCLE[dayIndex];

  await Notifications.scheduleNotificationAsync({
    content: {
      title: 'KARPAY',
      body: language === 'tr' ? item.tr : item.en,
    },
    trigger: {
      hour: 9,
      minute: 0,
      repeats: true,
    } as Notifications.DailyTriggerInput,
  });
}

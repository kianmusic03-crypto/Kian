import { Alert, SafeAreaView, StyleSheet, Text, View } from 'react-native';
import { useState } from 'react';
import { colors } from '@/constants/colors';
import { useStore } from '@/lib/store';
import { api } from '@/lib/api';
import { UploadBox } from '@/components/analysis/UploadBox';
import { SpendingTable, type SpendingRow } from '@/components/analysis/SpendingTable';
import { CoachVerdict } from '@/components/analysis/CoachVerdict';

interface AnalysisResult {
  rows: SpendingRow[];
  coachMessage: string;
  warnings: string[];
  priority: string;
}

const DEMO_RESULT: AnalysisResult = {
  rows: [
    { category: 'Food & Dining', amount: 4200, changePercent: 38 },
    { category: 'Transport', amount: 1800, changePercent: -5 },
    { category: 'Subscriptions', amount: 620, changePercent: 12 },
    { category: 'Entertainment', amount: 980, changePercent: 55 },
    { category: 'Shopping', amount: 2300, changePercent: 21 },
  ],
  coachMessage: 'Your grocery spending rose 38% — ₺1,240 over budget. Cut entertainment and review subscriptions first.',
  warnings: ['Food & Dining at 38% above last month', '₺620 on subscriptions — review unused ones'],
  priority: 'harcama_azalt',
};

export default function AnalysisScreen() {
  const profile = useStore(s => s.profile);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [loading, setLoading] = useState(false);

  const currency = profile?.currency ?? 'TRY';
  const isPremium = profile?.isPremium ?? false;

  async function handleManual() {
    // For now show demo data
    setResult(DEMO_RESULT);
  }

  async function handlePdf() {
    if (!isPremium) {
      Alert.alert('Premium Feature', 'Upgrade to Premium to upload PDF statements.');
      return;
    }
    setLoading(true);
    try {
      const res = await api.get<AnalysisResult>('/api/analysis/latest');
      setResult(res);
    } catch {
      setResult(DEMO_RESULT);
    } finally {
      setLoading(false);
    }
  }

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        <Text style={styles.screenTitle}>Analysis</Text>

        <UploadBox
          onPdf={handlePdf}
          onExcel={handlePdf}
          onManual={handleManual}
          loading={loading}
          isPremium={isPremium}
        />

        {result ? (
          <>
            <SpendingTable rows={result.rows} currency={currency} />
            <CoachVerdict
              message={result.coachMessage}
              warnings={result.warnings}
              priority={result.priority}
            />
          </>
        ) : (
          <View style={styles.empty}>
            <Text style={styles.emptyText}>Upload a statement to see your spending breakdown.</Text>
          </View>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg },
  container: { flex: 1, padding: 20, gap: 14 },
  screenTitle: { fontSize: 22, fontWeight: '700', color: colors.white },
  empty: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  emptyText: { fontSize: 14, color: colors.muted, textAlign: 'center', lineHeight: 22 },
});

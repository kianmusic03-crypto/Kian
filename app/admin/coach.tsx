import { SafeAreaView, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useEffect, useState } from 'react';
import { colors } from '@/constants/colors';
import { api } from '@/lib/api';
import { Button } from '@/components/ui/Button';
import { GlassCard } from '@/components/ui/GlassCard';

const TONES = ['strict', 'friendly', 'motivational', 'balanced'];

interface CoachConfig {
  tone: string;
  instructions: string;
}

export default function AdminCoachScreen() {
  const [config, setConfig] = useState<CoachConfig>({ tone: 'balanced', instructions: '' });
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [preview, setPreview] = useState('');

  useEffect(() => {
    api.get<CoachConfig>('/api/admin/coach').then(setConfig).catch(() => {});
  }, []);

  async function save() {
    setSaving(true);
    try {
      await api.post('/api/admin/coach', config);
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    } finally {
      setSaving(false);
    }
  }

  function generatePreview() {
    const toneDesc =
      config.tone === 'strict' ? 'Direct and firm, no excuses.' :
      config.tone === 'friendly' ? 'Warm and supportive, encouraging.' :
      config.tone === 'motivational' ? 'High-energy, push to achieve more.' :
      'Balanced approach — firm but fair.';
    setPreview(`[${config.tone.toUpperCase()}] ${toneDesc}${config.instructions ? ` Additional: ${config.instructions}` : ''}`);
  }

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <Text style={styles.title}>Coach Training</Text>

        <View style={styles.field}>
          <Text style={styles.label}>Coach Tone</Text>
          <View style={styles.tones}>
            {TONES.map(t => (
              <TouchableOpacity
                key={t}
                style={[styles.tone, config.tone === t && styles.toneActive]}
                onPress={() => setConfig(c => ({ ...c, tone: t }))}
                activeOpacity={0.8}
              >
                <Text style={[styles.toneLabel, config.tone === t && styles.toneLabelActive]}>
                  {t.charAt(0).toUpperCase() + t.slice(1)}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Custom Instructions</Text>
          <TextInput
            style={styles.textarea}
            value={config.instructions}
            onChangeText={v => setConfig(c => ({ ...c, instructions: v }))}
            placeholder="E.g. Always reference the 25-15-50-10 rule. Push users toward investing..."
            placeholderTextColor={colors.muted}
            multiline
            numberOfLines={5}
          />
        </View>

        <View style={styles.actions}>
          <Button label="Preview" onPress={generatePreview} variant="secondary" style={{ flex: 1 }} />
          <Button label={saved ? 'Saved!' : 'Save Config'} onPress={save} loading={saving} style={{ flex: 1 }} />
        </View>

        {preview !== '' && (
          <GlassCard style={styles.previewCard}>
            <Text style={styles.previewLabel}>Preview</Text>
            <Text style={styles.previewText}>{preview}</Text>
          </GlassCard>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg },
  container: { padding: 24, gap: 20 },
  title: { fontSize: 24, fontWeight: '700', color: colors.white },
  field: { gap: 10 },
  label: { fontSize: 12, fontWeight: '600', color: colors.muted, letterSpacing: 0.5, textTransform: 'uppercase' },
  tones: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  tone: { paddingHorizontal: 16, paddingVertical: 10, borderRadius: 20, borderWidth: 1, borderColor: colors.line, backgroundColor: colors.glass },
  toneActive: { borderColor: colors.green, backgroundColor: 'rgba(82,164,112,0.12)' },
  toneLabel: { fontSize: 14, color: colors.dim },
  toneLabelActive: { color: colors.green, fontWeight: '600' },
  textarea: {
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.glass,
    padding: 14,
    color: colors.white,
    fontSize: 15,
    minHeight: 120,
    textAlignVertical: 'top',
  },
  actions: { flexDirection: 'row', gap: 10 },
  previewCard: { padding: 16, gap: 8 },
  previewLabel: { fontSize: 11, fontWeight: '600', color: colors.muted, textTransform: 'uppercase', letterSpacing: 0.5 },
  previewText: { fontSize: 14, color: colors.dim, lineHeight: 20 },
});

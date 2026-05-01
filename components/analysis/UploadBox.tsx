import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { colors } from '@/constants/colors';
import { GlassCard } from '@/components/ui/GlassCard';
import { UploadIcon } from '@/components/ui/icons';

interface Props {
  onPdf: () => void;
  onExcel: () => void;
  onManual: () => void;
  loading?: boolean;
  isPremium?: boolean;
}

export function UploadBox({ onPdf, onExcel, onManual, loading, isPremium }: Props) {
  return (
    <GlassCard style={styles.card}>
      <View style={styles.iconWrap}>
        <UploadIcon color={colors.green} size={28} />
      </View>
      <Text style={styles.title}>Upload Statement</Text>
      <Text style={styles.desc}>PDF or Excel bank/credit card statement</Text>
      <View style={styles.buttons}>
        <TouchableOpacity
          style={[styles.btn, !isPremium && styles.btnLocked]}
          onPress={isPremium ? onPdf : undefined}
          activeOpacity={isPremium ? 0.75 : 1}
        >
          <Text style={styles.btnLabel}>PDF</Text>
          {!isPremium && <Text style={styles.locked}>Premium</Text>}
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.btn, !isPremium && styles.btnLocked]}
          onPress={isPremium ? onExcel : undefined}
          activeOpacity={isPremium ? 0.75 : 1}
        >
          <Text style={styles.btnLabel}>Excel</Text>
          {!isPremium && <Text style={styles.locked}>Premium</Text>}
        </TouchableOpacity>
        <TouchableOpacity style={styles.btn} onPress={onManual} activeOpacity={0.75}>
          <Text style={styles.btnLabel}>Manual</Text>
        </TouchableOpacity>
      </View>
    </GlassCard>
  );
}

const styles = StyleSheet.create({
  card: { padding: 20, alignItems: 'center', gap: 8 },
  iconWrap: {
    width: 56,
    height: 56,
    borderRadius: 16,
    backgroundColor: 'rgba(82,164,112,0.12)',
    borderWidth: 1,
    borderColor: 'rgba(82,164,112,0.25)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },
  title: { fontSize: 16, fontWeight: '700', color: colors.white },
  desc: { fontSize: 13, color: colors.muted, textAlign: 'center' },
  buttons: { flexDirection: 'row', gap: 10, marginTop: 8, width: '100%' },
  btn: {
    flex: 1,
    height: 40,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.glass,
    alignItems: 'center',
    justifyContent: 'center',
  },
  btnLocked: { opacity: 0.5 },
  btnLabel: { fontSize: 13, fontWeight: '600', color: colors.white },
  locked: { fontSize: 9, color: colors.muted, marginTop: 1 },
});

import { Modal, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useState } from 'react';
import { colors } from '@/constants/colors';
import { Button } from '@/components/ui/Button';

const CATEGORIES = ['Emergency Fund', 'Investment', 'Real Estate', 'Education', 'Travel', 'Vehicle', 'Business', 'Other'];

interface Props {
  visible: boolean;
  onClose: () => void;
  onSave: (goal: { title: string; targetAmount: number; deadline?: string; category: string }) => void;
  loading?: boolean;
}

export function AddGoalModal({ visible, onClose, onSave, loading }: Props) {
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('Emergency Fund');
  const [deadline, setDeadline] = useState('');

  function reset() {
    setTitle(''); setAmount(''); setCategory('Emergency Fund'); setDeadline('');
  }

  function save() {
    if (!title || !amount) return;
    onSave({ title, targetAmount: parseFloat(amount.replace(/,/g, '')), category, deadline: deadline || undefined });
    reset();
  }

  return (
    <Modal visible={visible} animationType="slide" presentationStyle="pageSheet" onRequestClose={onClose}>
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>New Goal</Text>
          <TouchableOpacity onPress={() => { reset(); onClose(); }}>
            <Text style={styles.close}>Cancel</Text>
          </TouchableOpacity>
        </View>
        <ScrollView contentContainerStyle={styles.form} keyboardShouldPersistTaps="handled">
          <View style={styles.field}>
            <Text style={styles.label}>Goal Title</Text>
            <TextInput style={styles.input} value={title} onChangeText={setTitle} placeholder="Emergency Fund" placeholderTextColor={colors.muted} />
          </View>
          <View style={styles.field}>
            <Text style={styles.label}>Target Amount</Text>
            <TextInput style={styles.input} value={amount} onChangeText={setAmount} placeholder="100,000" placeholderTextColor={colors.muted} keyboardType="numeric" />
          </View>
          <View style={styles.field}>
            <Text style={styles.label}>Category</Text>
            <View style={styles.pills}>
              {CATEGORIES.map(c => (
                <TouchableOpacity key={c} style={[styles.pill, category === c && styles.pillActive]} onPress={() => setCategory(c)}>
                  <Text style={[styles.pillText, category === c && styles.pillTextActive]}>{c}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
          <View style={styles.field}>
            <Text style={styles.label}>Target Date (optional)</Text>
            <TextInput style={styles.input} value={deadline} onChangeText={setDeadline} placeholder="2025-12-31" placeholderTextColor={colors.muted} />
          </View>
          <Button label="Save Goal" onPress={save} disabled={!title || !amount} loading={loading} style={styles.btn} />
        </ScrollView>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 20, paddingTop: 24, borderBottomWidth: 1, borderBottomColor: colors.line },
  title: { fontSize: 18, fontWeight: '700', color: colors.white },
  close: { fontSize: 16, color: colors.green },
  form: { padding: 20, gap: 20 },
  field: { gap: 8 },
  label: { fontSize: 12, fontWeight: '600', color: colors.muted, letterSpacing: 0.5, textTransform: 'uppercase' },
  input: { height: 50, borderRadius: 12, borderWidth: 1, borderColor: colors.line, backgroundColor: colors.glass, paddingHorizontal: 16, color: colors.white, fontSize: 16 },
  pills: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  pill: { paddingHorizontal: 12, paddingVertical: 7, borderRadius: 20, borderWidth: 1, borderColor: colors.line, backgroundColor: colors.glass },
  pillActive: { borderColor: colors.green, backgroundColor: 'rgba(82,164,112,0.12)' },
  pillText: { fontSize: 13, color: colors.dim },
  pillTextActive: { color: colors.green, fontWeight: '600' },
  btn: { marginTop: 8 },
});

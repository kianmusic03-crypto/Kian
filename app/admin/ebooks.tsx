import { Alert, FlatList, Modal, SafeAreaView, ScrollView, StyleSheet, Switch, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useEffect, useState } from 'react';
import { colors } from '@/constants/colors';
import { api } from '@/lib/api';
import { Button } from '@/components/ui/Button';
import { GlassCard } from '@/components/ui/GlassCard';
import { PlusIcon } from '@/components/ui/icons';

interface EBook {
  id: number;
  title: string;
  titleTr?: string;
  category: string;
  content: string;
  isPremium: boolean;
  sortOrder: number;
}

const CATEGORIES = ['Investing', 'Budgeting', 'Mindset', 'Business', 'Crypto'];
const EMPTY: EBook = { id: 0, title: '', titleTr: '', category: 'Investing', content: '', isPremium: true, sortOrder: 0 };

export default function AdminEBooksScreen() {
  const [books, setBooks] = useState<EBook[]>([]);
  const [editing, setEditing] = useState<EBook | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    api.get<EBook[]>('/api/admin/ebooks').then(setBooks).catch(() => {});
  }, []);

  async function save() {
    if (!editing) return;
    setSaving(true);
    try {
      if (editing.id) {
        const updated = await api.put<EBook>(`/api/admin/ebooks/${editing.id}`, editing);
        setBooks(bs => bs.map(b => b.id === updated.id ? updated : b));
      } else {
        const created = await api.post<EBook>('/api/admin/ebooks', editing);
        setBooks(bs => [...bs, created]);
      }
      setEditing(null);
    } finally {
      setSaving(false);
    }
  }

  async function deleteBook(id: number) {
    Alert.alert('Delete Book', 'This cannot be undone.', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete', style: 'destructive', onPress: async () => {
          await api.delete(`/api/admin/ebooks/${id}`).catch(() => {});
          setBooks(bs => bs.filter(b => b.id !== id));
        },
      },
    ]);
  }

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <Text style={styles.title}>E-Books</Text>
        <TouchableOpacity style={styles.addBtn} onPress={() => setEditing({ ...EMPTY })} activeOpacity={0.8}>
          <PlusIcon color={colors.green} size={18} />
        </TouchableOpacity>
      </View>

      <FlatList
        data={books}
        keyExtractor={b => String(b.id)}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <GlassCard style={styles.bookRow}>
            <View style={styles.bookInfo}>
              <Text style={styles.bookTitle}>{item.title}</Text>
              <Text style={styles.bookMeta}>{item.category} · {item.isPremium ? 'Premium' : 'Free'}</Text>
            </View>
            <View style={styles.bookActions}>
              <TouchableOpacity onPress={() => setEditing(item)} style={styles.editBtn}>
                <Text style={styles.editLabel}>Edit</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => deleteBook(item.id)} style={styles.deleteBtn}>
                <Text style={styles.deleteLabel}>Delete</Text>
              </TouchableOpacity>
            </View>
          </GlassCard>
        )}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyText}>No books yet. Tap + to add one.</Text>
          </View>
        }
      />

      <Modal visible={editing !== null} animationType="slide" presentationStyle="pageSheet" onRequestClose={() => setEditing(null)}>
        {editing && (
          <View style={styles.modal}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>{editing.id ? 'Edit Book' : 'New Book'}</Text>
              <TouchableOpacity onPress={() => setEditing(null)}>
                <Text style={styles.cancelLabel}>Cancel</Text>
              </TouchableOpacity>
            </View>
            <ScrollView contentContainerStyle={styles.form} keyboardShouldPersistTaps="handled">
              {[
                { key: 'title', label: 'Title (EN)', placeholder: 'Rich Dad Poor Dad' },
                { key: 'titleTr', label: 'Title (TR)', placeholder: 'Zengin Baba Yoksul Baba' },
                { key: 'sortOrder', label: 'Sort Order', placeholder: '0', keyboardType: 'numeric' },
              ].map(f => (
                <View key={f.key} style={styles.field}>
                  <Text style={styles.fieldLabel}>{f.label}</Text>
                  <TextInput
                    style={styles.input}
                    value={String((editing as any)[f.key] ?? '')}
                    onChangeText={v => setEditing(e => e ? { ...e, [f.key]: f.keyboardType === 'numeric' ? parseInt(v) || 0 : v } : e)}
                    placeholder={f.placeholder}
                    placeholderTextColor={colors.muted}
                    keyboardType={(f as any).keyboardType}
                  />
                </View>
              ))}

              <View style={styles.field}>
                <Text style={styles.fieldLabel}>Category</Text>
                <View style={styles.pills}>
                  {CATEGORIES.map(c => (
                    <TouchableOpacity key={c} style={[styles.pill, editing.category === c && styles.pillActive]} onPress={() => setEditing(e => e ? { ...e, category: c } : e)}>
                      <Text style={[styles.pillText, editing.category === c && styles.pillTextActive]}>{c}</Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>

              <View style={styles.field}>
                <Text style={styles.fieldLabel}>Content (Markdown)</Text>
                <TextInput
                  style={[styles.input, styles.textarea]}
                  value={editing.content}
                  onChangeText={v => setEditing(e => e ? { ...e, content: v } : e)}
                  placeholder="Book content in markdown..."
                  placeholderTextColor={colors.muted}
                  multiline
                  numberOfLines={10}
                  textAlignVertical="top"
                />
              </View>

              <View style={styles.toggleRow}>
                <Text style={styles.fieldLabel}>Premium</Text>
                <Switch
                  value={editing.isPremium}
                  onValueChange={v => setEditing(e => e ? { ...e, isPremium: v } : e)}
                  trackColor={{ true: colors.green, false: colors.glass }}
                />
              </View>

              <Button label={saving ? 'Saving...' : 'Save Book'} onPress={save} loading={saving} />
            </ScrollView>
          </View>
        )}
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 20, paddingTop: 24 },
  title: { fontSize: 24, fontWeight: '700', color: colors.white },
  addBtn: { width: 36, height: 36, borderRadius: 10, backgroundColor: 'rgba(82,164,112,0.12)', alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: 'rgba(82,164,112,0.3)' },
  list: { padding: 20, gap: 10 },
  bookRow: { flexDirection: 'row', alignItems: 'center', padding: 14 },
  bookInfo: { flex: 1 },
  bookTitle: { fontSize: 15, fontWeight: '600', color: colors.white },
  bookMeta: { fontSize: 12, color: colors.muted, marginTop: 2 },
  bookActions: { flexDirection: 'row', gap: 8 },
  editBtn: { paddingHorizontal: 10, paddingVertical: 6, borderRadius: 8, borderWidth: 1, borderColor: colors.line },
  editLabel: { fontSize: 13, color: colors.dim },
  deleteBtn: { paddingHorizontal: 10, paddingVertical: 6, borderRadius: 8, borderWidth: 1, borderColor: 'rgba(224,96,96,0.3)', backgroundColor: 'rgba(224,96,96,0.08)' },
  deleteLabel: { fontSize: 13, color: colors.red },
  empty: { alignItems: 'center', padding: 40 },
  emptyText: { fontSize: 14, color: colors.muted },
  modal: { flex: 1, backgroundColor: colors.bg },
  modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 20, paddingTop: 24, borderBottomWidth: 1, borderBottomColor: colors.line },
  modalTitle: { fontSize: 18, fontWeight: '700', color: colors.white },
  cancelLabel: { fontSize: 16, color: colors.green },
  form: { padding: 20, gap: 16 },
  field: { gap: 8 },
  fieldLabel: { fontSize: 12, fontWeight: '600', color: colors.muted, letterSpacing: 0.5, textTransform: 'uppercase' },
  input: { height: 48, borderRadius: 12, borderWidth: 1, borderColor: colors.line, backgroundColor: colors.glass, paddingHorizontal: 14, color: colors.white, fontSize: 15 },
  textarea: { height: 200, paddingTop: 12 },
  pills: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  pill: { paddingHorizontal: 12, paddingVertical: 7, borderRadius: 20, borderWidth: 1, borderColor: colors.line, backgroundColor: colors.glass },
  pillActive: { borderColor: colors.green, backgroundColor: 'rgba(82,164,112,0.12)' },
  pillText: { fontSize: 13, color: colors.dim },
  pillTextActive: { color: colors.green, fontWeight: '600' },
  toggleRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
});

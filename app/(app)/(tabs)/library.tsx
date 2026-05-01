import { FlatList, SafeAreaView, StyleSheet, Text, TextInput, View } from 'react-native';
import { useEffect, useState } from 'react';
import { colors } from '@/constants/colors';
import { useStore } from '@/lib/store';
import { api } from '@/lib/api';
import { BookCard, type Book } from '@/components/library/BookCard';
import { CategoryFilter } from '@/components/library/CategoryFilter';
import { BookReader } from '@/components/library/BookReader';

const CATEGORIES = ['Investing', 'Budgeting', 'Mindset', 'Business', 'Crypto'];

export default function LibraryScreen() {
  const profile = useStore(s => s.profile);
  const [books, setBooks] = useState<Book[]>([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [selectedBook, setSelectedBook] = useState<(Book & { content: string }) | null>(null);

  const language = (profile?.language as 'tr' | 'en') ?? 'tr';
  const isPremium = profile?.isPremium ?? false;

  useEffect(() => {
    api.get<Book[]>('/api/library').then(setBooks).catch(() => {});
  }, []);

  const filtered = books.filter(b => {
    const title = language === 'tr' && b.titleTr ? b.titleTr : b.title;
    const matchSearch = title.toLowerCase().includes(search.toLowerCase());
    const matchCat = category === 'All' || b.category === category;
    return matchSearch && matchCat;
  });

  async function handleBookPress(book: Book) {
    if (book.isPremium && !isPremium) return;
    try {
      const full = await api.get<Book & { content: string }>(`/api/library/${book.id}`);
      setSelectedBook(full);
    } catch {}
  }

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <Text style={styles.screenTitle}>Library</Text>
        <TextInput
          style={styles.search}
          value={search}
          onChangeText={setSearch}
          placeholder="Search books..."
          placeholderTextColor={colors.muted}
        />
      </View>

      <CategoryFilter categories={CATEGORIES} selected={category} onSelect={setCategory} />

      {books.length === 0 ? (
        <View style={styles.empty}>
          <Text style={styles.emptyText}>Books are added via the admin panel.</Text>
        </View>
      ) : (
        <FlatList
          data={filtered}
          numColumns={2}
          keyExtractor={b => String(b.id)}
          contentContainerStyle={styles.grid}
          columnWrapperStyle={styles.row}
          renderItem={({ item }) => (
            <View style={styles.col}>
              <BookCard
                book={item}
                onPress={handleBookPress}
                language={language}
                isPremium={isPremium}
              />
            </View>
          )}
          ListEmptyComponent={
            <View style={styles.empty}>
              <Text style={styles.emptyText}>No books found.</Text>
            </View>
          }
        />
      )}

      {selectedBook && (
        <BookReader
          book={selectedBook}
          visible
          onClose={() => setSelectedBook(null)}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg },
  header: { paddingHorizontal: 20, paddingTop: 16, gap: 12, paddingBottom: 8 },
  screenTitle: { fontSize: 22, fontWeight: '700', color: colors.white },
  search: {
    height: 42,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.glass,
    paddingHorizontal: 14,
    color: colors.white,
    fontSize: 15,
  },
  grid: { padding: 20, paddingTop: 12 },
  row: { gap: 12 },
  col: { flex: 1, marginBottom: 20 },
  empty: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 40 },
  emptyText: { fontSize: 14, color: colors.muted, textAlign: 'center' },
});

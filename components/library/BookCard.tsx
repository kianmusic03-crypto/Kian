import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { colors } from '@/constants/colors';
import { LockIcon } from '@/components/ui/icons';

export interface Book {
  id: number;
  title: string;
  titleTr?: string;
  category: string;
  isPremium: boolean;
  sortOrder: number;
}

interface Props {
  book: Book;
  onPress: (book: Book) => void;
  language?: 'tr' | 'en';
  isPremium?: boolean;
}

const CATEGORY_COLORS: Record<string, string> = {
  'Investing': 'rgba(82,164,112,0.15)',
  'Budgeting': 'rgba(96,148,224,0.15)',
  'Mindset': 'rgba(224,160,96,0.15)',
  'Business': 'rgba(224,96,224,0.15)',
  'Crypto': 'rgba(224,96,96,0.15)',
};

export function BookCard({ book, onPress, language = 'en', isPremium }: Props) {
  const locked = book.isPremium && !isPremium;
  const displayTitle = language === 'tr' && book.titleTr ? book.titleTr : book.title;
  const bg = CATEGORY_COLORS[book.category] ?? colors.glass;

  return (
    <TouchableOpacity style={styles.card} onPress={() => onPress(book)} activeOpacity={0.8}>
      <View style={[styles.cover, { backgroundColor: bg }]}>
        {locked && (
          <View style={styles.lockWrap}>
            <LockIcon color={colors.muted} size={18} />
          </View>
        )}
        <Text style={styles.initial}>{displayTitle[0]}</Text>
      </View>
      <Text style={styles.title} numberOfLines={2}>{displayTitle}</Text>
      <Text style={styles.category}>{book.category}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: { flex: 1, gap: 6 },
  cover: {
    aspectRatio: 0.7,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.line,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  initial: { fontSize: 36, fontWeight: '700', color: colors.white, opacity: 0.4 },
  lockWrap: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 28,
    height: 28,
    borderRadius: 8,
    backgroundColor: 'rgba(0,0,0,0.5)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: { fontSize: 13, fontWeight: '600', color: colors.white, lineHeight: 18 },
  category: { fontSize: 11, color: colors.muted },
});

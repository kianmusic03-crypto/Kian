import { ScrollView, StyleSheet, Text, TouchableOpacity } from 'react-native';
import { colors } from '@/constants/colors';

interface Props {
  categories: string[];
  selected: string;
  onSelect: (cat: string) => void;
}

export function CategoryFilter({ categories, selected, onSelect }: Props) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.container}
    >
      {['All', ...categories].map(cat => (
        <TouchableOpacity
          key={cat}
          style={[styles.pill, selected === cat && styles.pillActive]}
          onPress={() => onSelect(cat)}
          activeOpacity={0.75}
        >
          <Text style={[styles.label, selected === cat && styles.labelActive]}>{cat}</Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { paddingHorizontal: 20, gap: 8, paddingVertical: 4 },
  pill: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.glass,
  },
  pillActive: { borderColor: colors.green, backgroundColor: 'rgba(82,164,112,0.12)' },
  label: { fontSize: 13, color: colors.dim },
  labelActive: { color: colors.green, fontWeight: '600' },
});

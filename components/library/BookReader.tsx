import { Modal, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useState } from 'react';
import { colors } from '@/constants/colors';
import type { Book } from './BookCard';

interface Props {
  book: Book & { content: string };
  visible: boolean;
  onClose: () => void;
}

const FONT_SIZES = [14, 16, 19];

export function BookReader({ book, visible, onClose }: Props) {
  const [darkMode, setDarkMode] = useState(true);
  const [fontSizeIdx, setFontSizeIdx] = useState(1);

  const bg = darkMode ? colors.bg : '#F5F4F0';
  const fg = darkMode ? colors.white : '#1A1A1A';
  const fontSize = FONT_SIZES[fontSizeIdx];

  return (
    <Modal visible={visible} animationType="slide" onRequestClose={onClose}>
      <View style={[styles.container, { backgroundColor: bg }]}>
        <View style={[styles.header, { borderBottomColor: darkMode ? colors.line : '#E0DED8' }]}>
          <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
            <Text style={[styles.closeLabel, { color: colors.green }]}>Done</Text>
          </TouchableOpacity>
          <Text style={[styles.bookTitle, { color: fg }]} numberOfLines={1}>{book.title}</Text>
          <View style={styles.controls}>
            <TouchableOpacity onPress={() => setFontSizeIdx(i => (i + 1) % 3)} style={styles.ctrl}>
              <Text style={[styles.ctrlLabel, { color: fg }]}>A</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setDarkMode(d => !d)} style={styles.ctrl}>
              <Text style={[styles.ctrlLabel, { color: fg }]}>{darkMode ? '☀' : '☾'}</Text>
            </TouchableOpacity>
          </View>
        </View>
        <ScrollView contentContainerStyle={styles.content}>
          <Text style={[styles.body, { color: fg, fontSize, lineHeight: fontSize * 1.7 }]}>
            {book.content}
          </Text>
        </ScrollView>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 56,
    paddingBottom: 12,
    borderBottomWidth: 1,
  },
  closeBtn: { minWidth: 44 },
  closeLabel: { fontSize: 16 },
  bookTitle: { flex: 1, fontSize: 15, fontWeight: '600', textAlign: 'center' },
  controls: { flexDirection: 'row', gap: 8, minWidth: 44, justifyContent: 'flex-end' },
  ctrl: { padding: 4 },
  ctrlLabel: { fontSize: 16 },
  content: { padding: 24, paddingBottom: 60 },
  body: { fontFamily: 'Georgia' },
});

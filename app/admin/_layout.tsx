import { Stack } from 'expo-router';
import { useState } from 'react';
import { Alert, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { colors } from '@/constants/colors';

const ADMIN_PASSWORD = 'karpay2024';

export default function AdminLayout() {
  const [authed, setAuthed] = useState(false);
  const [pw, setPw] = useState('');

  function login() {
    if (pw === ADMIN_PASSWORD) {
      setAuthed(true);
    } else {
      Alert.alert('Access Denied', 'Incorrect password.');
      setPw('');
    }
  }

  if (!authed) {
    return (
      <View style={styles.gate}>
        <Text style={styles.title}>KARPAY Admin</Text>
        <TextInput
          style={styles.input}
          value={pw}
          onChangeText={setPw}
          placeholder="Password"
          placeholderTextColor={colors.muted}
          secureTextEntry
          onSubmitEditing={login}
        />
        <TouchableOpacity style={styles.btn} onPress={login} activeOpacity={0.8}>
          <Text style={styles.btnLabel}>Enter</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.bg } }} />
  );
}

const styles = StyleSheet.create({
  gate: { flex: 1, backgroundColor: colors.bg, justifyContent: 'center', alignItems: 'center', padding: 40, gap: 16 },
  title: { fontSize: 28, fontWeight: '700', color: colors.white, letterSpacing: 2, marginBottom: 16 },
  input: {
    width: '100%',
    height: 50,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.glass,
    paddingHorizontal: 16,
    color: colors.white,
    fontSize: 16,
  },
  btn: {
    width: '100%',
    height: 50,
    borderRadius: 12,
    backgroundColor: colors.green,
    justifyContent: 'center',
    alignItems: 'center',
  },
  btnLabel: { fontSize: 16, fontWeight: '600', color: '#fff' },
});

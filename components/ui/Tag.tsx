import { StyleSheet, Text, View } from 'react-native';
import { colors } from '@/constants/colors';

interface Props {
  label: string;
  variant?: 'green' | 'red' | 'muted';
}

export function Tag({ label, variant = 'muted' }: Props) {
  const bg =
    variant === 'green' ? 'rgba(82,164,112,0.15)' :
    variant === 'red'   ? 'rgba(224,96,96,0.15)'  :
    'rgba(239,238,234,0.08)';

  const fg =
    variant === 'green' ? colors.green :
    variant === 'red'   ? colors.red   :
    colors.dim;

  return (
    <View style={[styles.tag, { backgroundColor: bg }]}>
      <Text style={[styles.text, { color: fg }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  tag: {
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 3,
    alignSelf: 'flex-start',
  },
  text: {
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 0.2,
  },
});

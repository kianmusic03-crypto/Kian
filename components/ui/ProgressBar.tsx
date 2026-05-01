import { StyleSheet, View } from 'react-native';
import { colors } from '@/constants/colors';

interface Props {
  progress: number; // 0–1
  color?: string;
  height?: number;
}

export function ProgressBar({ progress, color = colors.green, height = 4 }: Props) {
  const clamped = Math.min(1, Math.max(0, progress));
  return (
    <View style={[styles.track, { height }]}>
      <View style={[styles.fill, { width: `${clamped * 100}%`, backgroundColor: color, height }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderRadius: 99,
    overflow: 'hidden',
    width: '100%',
  },
  fill: {
    borderRadius: 99,
  },
});

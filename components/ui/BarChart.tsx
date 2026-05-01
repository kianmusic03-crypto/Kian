import { StyleSheet, View } from 'react-native';
import { colors } from '@/constants/colors';

interface Props {
  data: number[];
  activeIndex?: number;
  height?: number;
}

export function BarChart({ data, activeIndex, height = 48 }: Props) {
  const max = Math.max(...data, 1);
  return (
    <View style={[styles.container, { height }]}>
      {data.map((value, i) => {
        const barHeight = (value / max) * height;
        const isActive = i === activeIndex;
        return (
          <View key={i} style={styles.barWrapper}>
            <View
              style={[
                styles.bar,
                {
                  height: barHeight,
                  backgroundColor: isActive ? colors.green : colors.faint,
                },
              ]}
            />
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 4,
  },
  barWrapper: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  bar: {
    borderRadius: 3,
    minHeight: 3,
  },
});

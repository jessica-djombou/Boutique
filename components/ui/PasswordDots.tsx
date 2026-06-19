import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Animated } from 'react-native';
import { Colors } from '@/constants/Colors';

type Status = 'idle' | 'error';

interface Props {
  filled: number;
  total?: number;
  status?: Status;
}

export function PasswordDots({ filled, total = 6, status = 'idle' }: Props) {
  const shake = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (status === 'error') {
      Animated.sequence([
        Animated.timing(shake, { toValue: 10, duration: 60, useNativeDriver: true }),
        Animated.timing(shake, { toValue: -10, duration: 60, useNativeDriver: true }),
        Animated.timing(shake, { toValue: 8, duration: 60, useNativeDriver: true }),
        Animated.timing(shake, { toValue: -8, duration: 60, useNativeDriver: true }),
        Animated.timing(shake, { toValue: 0, duration: 60, useNativeDriver: true }),
      ]).start();
    }
  }, [status]);

  return (
    <Animated.View style={[styles.row, { transform: [{ translateX: shake }] }]}>
      {Array.from({ length: total }).map((_, i) => {
        const active = i < filled;
        const color = status === 'error' && active ? Colors.danger
                    : active ? Colors.primary : 'transparent';
        const border = status === 'error' && active ? Colors.danger
                     : active ? Colors.primary : Colors.mediumGray;
        return (
          <View key={i} style={[styles.dot, { backgroundColor: color, borderColor: border }]} />
        );
      })}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: 12, justifyContent: 'center', alignItems: 'center' },
  dot: { width: 16, height: 16, borderRadius: 8, borderWidth: 2 },
});
import { Colors } from '@/constants/Colors';
import { Fonts } from '@/constants/Typography';
import React from 'react';
import {
    ActivityIndicator,
    StyleSheet,
    Text,
    TouchableOpacity,
    ViewStyle,
} from 'react-native';
import Animated, {
    useAnimatedStyle,
    useSharedValue,
    withSpring,
} from 'react-native-reanimated';

const AnimTouchable = Animated.createAnimatedComponent(TouchableOpacity);

export type BtnVariant = 'primary' | 'pink' | 'dark' | 'ghost';

interface Props {
  title: string;
  onPress: () => void;
  variant?: BtnVariant;
  loading?: boolean;
  disabled?: boolean;
  style?: ViewStyle;
}

export function AppButton({ title, onPress, variant = 'primary', loading, disabled, style }: Props) {
  const scale = useSharedValue(1);
  const animated = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));

  return (
    <AnimTouchable
      style={[styles.base, styles[variant], disabled && styles.disabled, animated, style]}
      onPress={onPress}
      onPressIn={() => { scale.value = withSpring(0.96); }}
      onPressOut={() => { scale.value = withSpring(1); }}
      activeOpacity={0.9}
      disabled={disabled || loading}
    >
      {loading
        ? <ActivityIndicator color="#fff" />
        : <Text style={[styles.text, variant === 'ghost' && styles.ghostText]}>
            {title}
          </Text>
      }
    </AnimTouchable>
  );
}

const styles = StyleSheet.create({
  base:      { height: 56, borderRadius: 28, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 24 },
  primary:   { backgroundColor: Colors.primary },
  pink:      { backgroundColor: Colors.pink },
  dark:      { backgroundColor: Colors.charcoal },
  ghost:     { backgroundColor: 'transparent' },
  disabled:  { opacity: 0.5 },
  text:      { fontFamily: Fonts.semibold, fontSize: 16, color: Colors.white },
  ghostText: { color: Colors.gray },
});
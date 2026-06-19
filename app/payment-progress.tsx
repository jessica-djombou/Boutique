import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import { router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Icon } from '@/components/ui/Icon';
import { Colors } from '@/constants/Colors';
import { Fonts, FontSizes } from '@/constants/Typography';

export default function PaymentProgressScreen() {
  const spin  = useRef(new Animated.Value(0)).current;
  const pulse = useRef(new Animated.Value(0.8)).current;

  useEffect(() => {
    Animated.loop(
      Animated.timing(spin, { toValue: 1, duration: 1200, useNativeDriver: true })
    ).start();
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, { toValue: 1.1, duration: 600, useNativeDriver: true }),
        Animated.timing(pulse, { toValue: 0.8, duration: 600, useNativeDriver: true }),
      ])
    ).start();

    const t = setTimeout(() => {
      // Simuler 80% succès / 20% échec
      Math.random() > 0.2
        ? router.replace('/payment-success')
        : router.replace('/payment-failed');
    }, 3500);
    return () => clearTimeout(t);
  }, []);

  const rotate = spin.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '360deg'] });

  return (
    <LinearGradient colors={[Colors.primaryDark, Colors.primary, '#6B8EFF']} style={styles.container}>
      <View style={styles.content}>
        {/* Spinner */}
        <View style={styles.spinnerWrap}>
          <Animated.View style={{ transform: [{ rotate }, { scale: pulse }] }}>
            <Icon family="mci" name="loading" size={72} color="rgba(255,255,255,0.9)" />
          </Animated.View>
          <View style={styles.lockCenter}>
            <Icon family="ion" name="lock-closed" size={22} color={Colors.white} />
          </View>
        </View>

        <Text style={styles.title}>Payment in Progress</Text>
        <Text style={styles.sub}>
          Please wait while we securely{'\n'}process your payment...
        </Text>

        {/* Steps */}
        {[
          { label: 'Verifying card details',     done: true },
          { label: 'Contacting your bank',       done: true },
          { label: 'Confirming transaction',     done: false },
        ].map((s, i) => (
          <View key={i} style={styles.stepRow}>
            <View style={[styles.stepDot, s.done && styles.stepDotDone]}>
              {s.done
                ? <Icon family="ion" name="checkmark" size={12} color={Colors.white} />
                : <Animated.View style={[styles.stepPending, { opacity: pulse }]} />
              }
            </View>
            <Text style={[styles.stepText, s.done && styles.stepTextDone]}>
              {s.label}
            </Text>
          </View>
        ))}

        <Text style={styles.note}>
          <Icon family="ion" name="shield-checkmark-outline" size={14} color="rgba(255,255,255,0.7)" />
          {' '}Do not close the app
        </Text>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container:  { flex: 1 },
  content:    { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 32 },
  spinnerWrap: { width: 120, height: 120, justifyContent: 'center', alignItems: 'center', marginBottom: 32 },
  lockCenter: { position: 'absolute' },
  title:      { fontFamily: Fonts.bold, fontSize: FontSizes.xxl, color: Colors.white, textAlign: 'center', marginBottom: 12 },
  sub:        { fontFamily: Fonts.regular, fontSize: 15, color: 'rgba(255,255,255,0.8)', textAlign: 'center', lineHeight: 22, marginBottom: 36 },
  stepRow:    { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 14, width: '100%' },
  stepDot:    { width: 28, height: 28, borderRadius: 14, backgroundColor: 'rgba(255,255,255,0.25)', justifyContent: 'center', alignItems: 'center' },
  stepDotDone: { backgroundColor: Colors.success },
  stepPending: { width: 8, height: 8, borderRadius: 4, backgroundColor: Colors.white },
  stepText:   { fontFamily: Fonts.regular, fontSize: 14, color: 'rgba(255,255,255,0.7)' },
  stepTextDone: { color: Colors.white, fontFamily: Fonts.semibold },
  note:       { fontFamily: Fonts.regular, fontSize: 13, color: 'rgba(255,255,255,0.6)', marginTop: 32, textAlign: 'center' },
});
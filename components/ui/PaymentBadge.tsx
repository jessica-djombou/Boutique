import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Icon } from '@/components/ui/Icon';
import { Colors } from '@/constants/Colors';
import { Fonts } from '@/constants/Typography';

// ── Visa ──────────────────────────────────────────────────
export function VisaBadge({ size = 36 }: { size?: number }) {
  return (
    <View style={[styles.visa, { width: size * 1.65, height: size, borderRadius: size * 0.18 }]}>
      <Text style={[styles.visaText, { fontSize: size * 0.42 }]}>VISA</Text>
    </View>
  );
}

// ── Mastercard ────────────────────────────────────────────
export function MastercardBadge({ size = 36 }: { size?: number }) {
  const r = size * 0.42;
  return (
    <View style={{ width: size * 1.65, height: size, justifyContent: 'center', alignItems: 'center' }}>
      <View style={[styles.mcRed,    { width: r*2, height: r*2, borderRadius: r, left: size*0.12 }]} />
      <View style={[styles.mcOrange, { width: r*2, height: r*2, borderRadius: r, right: size*0.12 }]} />
    </View>
  );
}

// ── Apple Pay ─────────────────────────────────────────────
export function ApplePayBadge({ size = 36 }: { size?: number }) {
  return (
    <View style={[styles.dark, { width: size * 2.2, height: size, borderRadius: size * 0.18, flexDirection: 'row', gap: 5 }]}>
      <Icon family="ant" name="apple1" size={size * 0.55} color="#fff" />
      <Text style={[styles.appleText, { fontSize: size * 0.35 }]}>Pay</Text>
    </View>
  );
}

// ── Google Pay ────────────────────────────────────────────
export function GooglePayBadge({ size = 36 }: { size?: number }) {
  return (
    <View style={[styles.border, { width: size * 2.5, height: size, borderRadius: size * 0.18, flexDirection: 'row', gap: 3 }]}>
      <Text style={[styles.gpG, { fontSize: size * 0.42 }]}>G</Text>
      <Text style={[styles.gpPay, { fontSize: size * 0.35 }]}>Pay</Text>
    </View>
  );
}

// ── PayPal ────────────────────────────────────────────────
export function PayPalBadge({ size = 36 }: { size?: number }) {
  return (
    <View style={[styles.paypal, { width: size * 2.2, height: size, borderRadius: size * 0.18 }]}>
      <Text style={[styles.paypalText, { fontSize: size * 0.38 }]}>PayPal</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  visa:       { backgroundColor: '#1A1F71', justifyContent: 'center', alignItems: 'center' },
  visaText:   { color: '#fff', fontFamily: Fonts.bold, letterSpacing: 1.5 },
  mcRed:      { position: 'absolute', backgroundColor: '#EB001B', opacity: 0.92 },
  mcOrange:   { position: 'absolute', backgroundColor: '#F79E1B', opacity: 0.85 },
  dark:       { backgroundColor: '#1A1A1A', justifyContent: 'center', alignItems: 'center' },
  appleText:  { color: '#fff', fontFamily: Fonts.semibold },
  border:     { backgroundColor: '#fff', borderWidth: 1.5, borderColor: '#E5E5EA', justifyContent: 'center', alignItems: 'center' },
  gpG:        { color: '#4285F4', fontFamily: Fonts.bold },
  gpPay:      { color: '#1A1A1A', fontFamily: Fonts.semibold },
  paypal:     { backgroundColor: '#003087', justifyContent: 'center', alignItems: 'center' },
  paypalText: { color: '#fff', fontFamily: Fonts.bold },
});
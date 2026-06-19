import { Icon } from '@/components/ui/Icon';
import { Colors } from '@/constants/Colors';
import { Fonts, FontSizes } from '@/constants/Typography';
import { router } from 'expo-router';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const REASONS = [
  { icon: 'credit-card-off-outline', family: 'mci', text: 'Insufficient funds' },
  { icon: 'wifi-off',               family: 'feather', text: 'Network error' },
  { icon: 'alert-circle-outline',   family: 'ion', text: 'Card declined by bank' },
];

export default function PaymentFailedScreen() {
  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.content}>
        <View style={styles.iconWrap}>
          <Icon family="ion" name="close" size={48} color={Colors.white} />
        </View>

        <Text style={styles.title}>Payment Failed</Text>
        <Text style={styles.sub}>
          We couldn't process your payment.{'\n'}Please try again or use a different method.
        </Text>

        <View style={styles.reasonCard}>
          <Text style={styles.reasonTitle}>Possible reasons:</Text>
          {REASONS.map((r, i) => (
            <View key={i} style={styles.reasonRow}>
              <Icon family={r.family as any} name={r.icon} size={18} color={Colors.danger} />
              <Text style={styles.reasonText}>{r.text}</Text>
            </View>
          ))}
        </View>

        <TouchableOpacity style={styles.retryBtn} onPress={() => router.back()}>
          <Icon family="ion" name="refresh" size={18} color={Colors.white} />
          <Text style={styles.retryText}>Try Again</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.changeBtn} onPress={() => router.push('/payment-method')}>
          <Icon family="ion" name="card-outline" size={18} color={Colors.primary} />
          <Text style={styles.changeText}>Change Payment Method</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => router.replace('/(tabs)')} style={{ marginTop: 16 }}>
          <Text style={styles.cancelText}>Cancel Order</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe:        { flex: 1, backgroundColor: Colors.white },
  content:     { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 32 },
  iconWrap:    { width: 100, height: 100, borderRadius: 50, backgroundColor: Colors.danger, justifyContent: 'center', alignItems: 'center', marginBottom: 24 },
  title:       { fontFamily: Fonts.bold, fontSize: FontSizes.xxl, color: Colors.black, textAlign: 'center', marginBottom: 10 },
  sub:         { fontFamily: Fonts.regular, fontSize: 15, color: Colors.gray, textAlign: 'center', lineHeight: 22, marginBottom: 28 },
  reasonCard:  { width: '100%', backgroundColor: '#FFF0F0', borderRadius: 20, padding: 20, marginBottom: 28 },
  reasonTitle: { fontFamily: Fonts.semibold, fontSize: 14, color: Colors.black, marginBottom: 12 },
  reasonRow:   { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 10 },
  reasonText:  { fontFamily: Fonts.regular, fontSize: 14, color: Colors.charcoal },
  retryBtn:    { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10, width: '100%', backgroundColor: Colors.primary, height: 56, borderRadius: 28, marginBottom: 14 },
  retryText:   { fontFamily: Fonts.bold, fontSize: 16, color: Colors.white },
  changeBtn:   { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10, width: '100%', height: 56, borderRadius: 28, borderWidth: 2, borderColor: Colors.primary },
  changeText:  { fontFamily: Fonts.bold, fontSize: 15, color: Colors.primary },
  cancelText:  { fontFamily: Fonts.medium, fontSize: 14, color: Colors.gray, textDecorationLine: 'underline' },
});
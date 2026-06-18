import { Icon } from '@/components/ui/Icon';
import { Colors } from '@/constants/Colors';
import { Fonts, FontSizes } from '@/constants/Typography';
import { useCart } from '@/store/CartContext';
import { router } from 'expo-router';
import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const ORDER_NUM = `#SH${Math.floor(Math.random() * 90000) + 10000}`;

export default function PaymentSuccessScreen() {
  const { total, clearCart } = useCart();
  const scale = useRef(new Animated.Value(0)).current;
  const fade  = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    clearCart();
    Animated.sequence([
      Animated.spring(scale, { toValue: 1, tension: 50, friction: 5, useNativeDriver: true }),
      Animated.timing(fade,  { toValue: 1, duration: 400, useNativeDriver: true }),
    ]).start();
  }, []);

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.content}>
        {/* Check animation */}
        <Animated.View style={[styles.checkWrap, { transform: [{ scale }] }]}>
          <View style={styles.checkOuter}>
            <View style={styles.checkInner}>
              <Icon family="ion" name="checkmark" size={48} color={Colors.white} />
            </View>
          </View>
        </Animated.View>

        <Animated.View style={{ opacity: fade, alignItems: 'center' }}>
          <Text style={styles.title}>Payment Successful!</Text>
          <Text style={styles.sub}>Your order has been placed successfully 🎉</Text>

          {/* Order card */}
          <View style={styles.orderCard}>
            <View style={styles.orderRow}>
              <Icon family="mci" name="receipt" size={18} color={Colors.primary} />
              <Text style={styles.orderLabel}>Order Number</Text>
              <Text style={styles.orderVal}>{ORDER_NUM}</Text>
            </View>
            <View style={styles.orderRow}>
              <Icon family="mci" name="truck-fast-outline" size={18} color={Colors.primary} />
              <Text style={styles.orderLabel}>Est. Delivery</Text>
              <Text style={styles.orderVal}>3-5 business days</Text>
            </View>
            <View style={styles.orderRow}>
              <Icon family="ion" name="card" size={18} color={Colors.primary} />
              <Text style={styles.orderLabel}>Amount Paid</Text>
              <Text style={[styles.orderVal, { color: Colors.success }]}>${(total + 5.99).toFixed(2)}</Text>
            </View>
          </View>

          {/* Actions */}
          <TouchableOpacity
            style={styles.trackBtn}
            onPress={() => router.push('/order-status')}
          >
            <Icon family="mci" name="truck-outline" size={18} color={Colors.white} />
            <Text style={styles.trackBtnText}>Track My Order</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.shopBtn}
            onPress={() => router.replace('/(tabs)')}
          >
            <Text style={styles.shopBtnText}>Continue Shopping</Text>
          </TouchableOpacity>
        </Animated.View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe:       { flex: 1, backgroundColor: Colors.white },
  content:    { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 32 },
  checkWrap:  { marginBottom: 28 },
  checkOuter: { width: 110, height: 110, borderRadius: 55, backgroundColor: Colors.success + '22', justifyContent: 'center', alignItems: 'center' },
  checkInner: { width: 80, height: 80, borderRadius: 40, backgroundColor: Colors.success, justifyContent: 'center', alignItems: 'center' },
  title:      { fontFamily: Fonts.bold, fontSize: FontSizes.xxl, color: Colors.black, textAlign: 'center', marginBottom: 10 },
  sub:        { fontFamily: Fonts.regular, fontSize: 15, color: Colors.gray, textAlign: 'center', lineHeight: 22, marginBottom: 28 },
  orderCard:  { width: '100%', backgroundColor: Colors.lightGray, borderRadius: 20, padding: 20, gap: 14, marginBottom: 28 },
  orderRow:   { flexDirection: 'row', alignItems: 'center', gap: 10 },
  orderLabel: { flex: 1, fontFamily: Fonts.regular, fontSize: 14, color: Colors.gray },
  orderVal:   { fontFamily: Fonts.bold, fontSize: 14, color: Colors.black },
  trackBtn:   { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10, width: '100%', backgroundColor: Colors.primary, height: 56, borderRadius: 28, marginBottom: 14, shadowColor: Colors.primary, shadowOpacity: 0.3, shadowOffset: { width: 0, height: 8 }, shadowRadius: 16, elevation: 6 },
  trackBtnText: { fontFamily: Fonts.bold, fontSize: 16, color: Colors.white , alignContent: 'center',justifyContent: 'center' },
  shopBtn:    { paddingVertical: 12 },
  shopBtnText: { fontFamily: Fonts.semibold, fontSize: 15, color: Colors.gray, textDecorationLine: 'underline' },
});
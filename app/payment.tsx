import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView,
  TouchableOpacity, Image,
} from 'react-native';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Icon } from '@/components/ui/Icon';
import { VisaBadge } from '@/components/ui/PaymentBadge';
import { useCart } from '@/store/CartContext';
import { Colors } from '@/constants/Colors';
import { Fonts, FontSizes } from '@/constants/Typography';

export default function PaymentScreen() {
  const { items, total } = useCart();
  const [expanded, setExpanded] = useState(false);
  const shipping  = total > 100 ? 0 : 5.99;
  const finalTotal = total + shipping;

  return (
    <SafeAreaView style={styles.safe}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Icon name="arrow-back" size={22} color={Colors.black} />
        </TouchableOpacity>
        <Text style={styles.title}>Payment</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>

        {/* ─── Items Summary (collapsible) ─── */}
        <TouchableOpacity style={styles.section} onPress={() => setExpanded(!expanded)}>
          <View style={styles.sectionTop}>
            <Icon family="mci" name="shopping-outline" size={20} color={Colors.primary} />
            <Text style={styles.sectionLabel}>{items.length} items in order</Text>
            <Icon
              family="ion"
              name={expanded ? 'chevron-up' : 'chevron-down'}
              size={18}
              color={Colors.gray}
              style={{ marginLeft: 'auto' }}
            />
          </View>
          {expanded && items.map((item) => (
            <View key={item.id} style={styles.miniItem}>
              <Image source={{ uri: item.img }} style={styles.miniImg} />
              <View style={{ flex: 1 }}>
                <Text style={styles.miniName}>{item.name}</Text>
                <Text style={styles.miniVariant}>Qty: {item.qty} · Size: {item.size}</Text>
              </View>
              <Text style={styles.miniPrice}>${(item.price * item.qty).toFixed(2)}</Text>
            </View>
          ))}
        </TouchableOpacity>

        {/* ─── Shipping Address ─── */}
        <View style={styles.section}>
          <View style={styles.sectionTop}>
            <Icon family="ion" name="location" size={20} color={Colors.primary} />
            <Text style={styles.sectionLabel}>Delivery Address</Text>
            <TouchableOpacity style={styles.editBtn} onPress={() => router.push('/shipping')}>
              <Icon family="feather" name="edit-2" size={14} color={Colors.primary} />
              <Text style={styles.editText}>Edit</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.addressCard}>
            <View style={styles.addressRow}>
              <View style={styles.addressIcon}>
                <Icon family="ion" name="home" size={16} color={Colors.white} />
              </View>
              <View>
                <Text style={styles.addressName}>Home</Text>
                <Text style={styles.addressText}>123 Main Street, Douala</Text>
                <Text style={styles.addressText}>Cameroon, 00237</Text>
              </View>
            </View>
          </View>
        </View>

        {/* ─── Delivery Option ─── */}
        <View style={styles.section}>
          <View style={styles.sectionTop}>
            <Icon family="mci" name="truck-fast-outline" size={20} color={Colors.primary} />
            <Text style={styles.sectionLabel}>Delivery Option</Text>
          </View>
          {[
            { id: 'standard', label: 'Standard', time: '3-5 days', price: 'Free', icon: 'truck-outline' },
            { id: 'express',  label: 'Express',  time: '1-2 days', price: '$9.99', icon: 'rocket-outline' },
          ].map((opt, i) => (
            <TouchableOpacity key={opt.id} style={[styles.deliveryOpt, i === 0 && styles.deliveryOptOn]}>
              <Icon family="mci" name={opt.icon as any} size={22} color={i === 0 ? Colors.primary : Colors.gray} />
              <View style={{ flex: 1, marginLeft: 12 }}>
                <Text style={[styles.delivLabel, i === 0 && { color: Colors.primary }]}>{opt.label}</Text>
                <Text style={styles.delivTime}>{opt.time}</Text>
              </View>
              <Text style={[styles.delivPrice, i === 0 && { color: Colors.primary }]}>{opt.price}</Text>
              <View style={[styles.radio, i === 0 && styles.radioOn]}>
                {i === 0 && <View style={styles.radioDot} />}
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* ─── Payment Method ─── */}
        <View style={styles.section}>
          <View style={styles.sectionTop}>
            <Icon family="ion" name="card" size={20} color={Colors.primary} />
            <Text style={styles.sectionLabel}>Payment Method</Text>
            <TouchableOpacity style={styles.editBtn} onPress={() => router.push('/payment-method')}>
              <Icon family="feather" name="edit-2" size={14} color={Colors.primary} />
              <Text style={styles.editText}>Change</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.cardRow}>
            <VisaBadge size={32} />
            <View style={{ marginLeft: 12 }}>
              <Text style={styles.cardLabel}>Visa Card</Text>
              <Text style={styles.cardNum}>•••• •••• •••• 4242</Text>
            </View>
          </View>
        </View>

        {/* ─── Voucher ─── */}
        <TouchableOpacity style={styles.voucherRow} onPress={() => router.push('/add-voucher')}>
          <Icon family="mci" name="ticket-percent-outline" size={20} color={Colors.primary} />
          <Text style={styles.voucherText}>Add Promo Code / Voucher</Text>
          <Icon family="ion" name="chevron-forward" size={18} color={Colors.gray} />
        </TouchableOpacity>

        {/* ─── Price Breakdown ─── */}
        <View style={styles.priceCard}>
          {[
            { label: 'Subtotal',  val: `$${total.toFixed(2)}` },
            { label: 'Shipping',  val: shipping === 0 ? 'Free 🎉' : `$${shipping.toFixed(2)}` },
            { label: 'Discount',  val: '-$0.00' },
          ].map((r) => (
            <View key={r.label} style={styles.priceRow}>
              <Text style={styles.priceLabel}>{r.label}</Text>
              <Text style={styles.priceVal}>{r.val}</Text>
            </View>
          ))}
          <View style={styles.totalLine} />
          <View style={styles.priceRow}>
            <Text style={styles.totalLabel}>Total</Text>
            <Text style={styles.totalVal}>${finalTotal.toFixed(2)}</Text>
          </View>
        </View>

        <View style={{ height: 120 }} />
      </ScrollView>

      {/* ─── Place Order ─── */}
      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.payBtn}
          onPress={() => router.push('/payment-progress')}
        >
          <Icon family="ion" name="shield-checkmark" size={20} color={Colors.white} />
          <Text style={styles.payBtnText}>Pay ${finalTotal.toFixed(2)}</Text>
        </TouchableOpacity>
        <Text style={styles.secureText}>
          <Icon family="ion" name="lock-closed" size={12} color={Colors.gray} />
          {' '}Secured by SSL encryption
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe:          { flex: 1, backgroundColor: Colors.white },
  header:        { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingVertical: 12 },
  backBtn:       { width: 40, height: 40, borderRadius: 20, backgroundColor: Colors.lightGray, justifyContent: 'center', alignItems: 'center' },
  title:         { fontFamily: Fonts.bold, fontSize: FontSizes.lg, color: Colors.black },
  scroll:        { paddingHorizontal: 20 },
  section:       { backgroundColor: Colors.lightGray, borderRadius: 18, padding: 16, marginBottom: 12 },
  sectionTop:    { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 12 },
  sectionLabel:  { fontFamily: Fonts.semibold, fontSize: 15, color: Colors.black },
  editBtn:       { flexDirection: 'row', alignItems: 'center', gap: 4, marginLeft: 'auto' },
  editText:      { fontFamily: Fonts.medium, fontSize: 13, color: Colors.primary },
  miniItem:      { flexDirection: 'row', alignItems: 'center', gap: 10, marginTop: 10 },
  miniImg:       { width: 48, height: 48, borderRadius: 10, resizeMode: 'cover' },
  miniName:      { fontFamily: Fonts.medium, fontSize: 13, color: Colors.black },
  miniVariant:   { fontFamily: Fonts.regular, fontSize: 11, color: Colors.gray, marginTop: 2 },
  miniPrice:     { fontFamily: Fonts.bold, fontSize: 13, color: Colors.primary },
  addressCard:   { backgroundColor: Colors.white, borderRadius: 14, padding: 14 },
  addressRow:    { flexDirection: 'row', alignItems: 'flex-start', gap: 12 },
  addressIcon:   { width: 36, height: 36, borderRadius: 18, backgroundColor: Colors.primary, justifyContent: 'center', alignItems: 'center' },
  addressName:   { fontFamily: Fonts.bold, fontSize: 14, color: Colors.black },
  addressText:   { fontFamily: Fonts.regular, fontSize: 13, color: Colors.gray, marginTop: 2 },
  deliveryOpt:   { flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.white, borderRadius: 14, padding: 14, marginTop: 8, borderWidth: 1.5, borderColor: Colors.border },
  deliveryOptOn: { borderColor: Colors.primary, backgroundColor: Colors.primaryLight },
  delivLabel:    { fontFamily: Fonts.semibold, fontSize: 14, color: Colors.black },
  delivTime:     { fontFamily: Fonts.regular, fontSize: 12, color: Colors.gray, marginTop: 2 },
  delivPrice:    { fontFamily: Fonts.bold, fontSize: 14, color: Colors.black, marginRight: 10 },
  radio:         { width: 20, height: 20, borderRadius: 10, borderWidth: 2, borderColor: Colors.mediumGray, justifyContent: 'center', alignItems: 'center' },
  radioOn:       { borderColor: Colors.primary },
  radioDot:      { width: 10, height: 10, borderRadius: 5, backgroundColor: Colors.primary },
  cardRow:       { flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.white, borderRadius: 14, padding: 14 },
  cardLabel:     { fontFamily: Fonts.semibold, fontSize: 14, color: Colors.black },
  cardNum:       { fontFamily: Fonts.regular, fontSize: 13, color: Colors.gray, marginTop: 2 },
  voucherRow:    { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: Colors.primaryLight, borderRadius: 16, padding: 16, marginBottom: 12 },
  voucherText:   { flex: 1, fontFamily: Fonts.medium, fontSize: 14, color: Colors.primary },
  priceCard:     { backgroundColor: Colors.lightGray, borderRadius: 18, padding: 18, marginBottom: 12 },
  priceRow:      { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 },
  priceLabel:    { fontFamily: Fonts.regular, fontSize: 14, color: Colors.gray },
  priceVal:      { fontFamily: Fonts.medium, fontSize: 14, color: Colors.black },
  totalLine:     { height: 1, backgroundColor: Colors.border, marginBottom: 12 },
  totalLabel:    { fontFamily: Fonts.bold, fontSize: FontSizes.md, color: Colors.black },
  totalVal:      { fontFamily: Fonts.bold, fontSize: FontSizes.lg, color: Colors.primary },
  footer:        { paddingHorizontal: 20, paddingVertical: 16, paddingBottom: 32, borderTopWidth: 1, borderTopColor: Colors.border, backgroundColor: Colors.white },
  payBtn:        { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10, backgroundColor: Colors.primary, height: 56, borderRadius: 28, shadowColor: Colors.primary, shadowOpacity: 0.3, shadowOffset: { width: 0, height: 8 }, shadowRadius: 16, elevation: 6 },
  payBtnText:    { fontFamily: Fonts.bold, fontSize: 17, color: Colors.white },
  secureText:    { fontFamily: Fonts.regular, fontSize: 12, color: Colors.gray, textAlign: 'center', marginTop: 10 },
});
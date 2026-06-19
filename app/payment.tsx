import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView,
  TouchableOpacity, Image,
} from 'react-native';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Icon }       from '@/components/ui/Icon';
import { useCart }    from '@/store/CartContext';
import { useVoucher } from '@/store/VoucherContext';
import { useAddress } from '@/store/AddressContext';
import { useToast }   from '@/components/ui/Toast';
import { hapticLight, hapticSuccess } from '@/utils/actions';
import { Colors } from '@/constants/Colors';
import { Fonts, FontSizes } from '@/constants/Typography';

const DELIVERY = [
  { id: 'std',  label: 'Standard',  sub: '3-5 jours ouvrés', price: 5.99, icon: 'truck-outline'      },
  { id: 'exp',  label: 'Express',   sub: '1-2 jours ouvrés', price: 12.99, icon: 'truck-fast-outline' },
  { id: 'free', label: 'Gratuit',   sub: '7-10 jours',       price: 0,    icon: 'cube-outline'        },
] as const;

export default function PaymentScreen() {
  const { items, total } = useCart();
  const { activeVoucher, getDiscount } = useVoucher();
  const { defaultAddress } = useAddress();
  const toast = useToast();

  const [deliveryId, setDeliveryId] = useState<typeof DELIVERY[number]['id']>('std');
  const [expanded,   setExpanded]   = useState(false);

  const selectedDelivery = DELIVERY.find((d) => d.id === deliveryId)!;
  const discount  = getDiscount(total);
  const finalTotal = total - discount + selectedDelivery.price;

  const handlePay = () => {
    hapticSuccess();
    router.push('/payment-progress');
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Icon name="arrow-back" size={22} color={Colors.black} />
        </TouchableOpacity>
        <Text style={styles.title}>Paiement</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>

        {/* Adresse — depuis AddressContext */}
        <View style={styles.section}>
          <View style={styles.sectionRow}>
            <Text style={styles.sectionTitle}>📍 Adresse de livraison</Text>
            <TouchableOpacity onPress={() => { hapticLight(); router.push('/manage-addresses'); }}>
              <Text style={styles.changeText}>Modifier</Text>
            </TouchableOpacity>
          </View>
          {defaultAddress ? (
            <View style={styles.addressCard}>
              <View style={[styles.addrIcon, { backgroundColor: Colors.primaryLight }]}>
                <Icon family="ion" name="location-outline" size={18} color={Colors.primary} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.addrLabel}>{defaultAddress.label}</Text>
                <Text style={styles.addrText}>{defaultAddress.street}</Text>
                <Text style={styles.addrText}>{defaultAddress.city}, {defaultAddress.country}</Text>
              </View>
              <View style={styles.defaultBadge}>
                <Text style={styles.defaultText}>Par défaut</Text>
              </View>
            </View>
          ) : (
            <TouchableOpacity
              style={styles.addAddrBtn}
              onPress={() => router.push('/manage-addresses')}
            >
              <Icon family="ion" name="add-circle-outline" size={20} color={Colors.primary} />
              <Text style={styles.addAddrText}>Ajouter une adresse</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Articles commandés */}
        <View style={styles.section}>
          <TouchableOpacity
            style={styles.sectionRow}
            onPress={() => setExpanded(!expanded)}
          >
            <Text style={styles.sectionTitle}>🛍️ Articles ({items.length})</Text>
            <Icon family="ion" name={expanded ? 'chevron-up' : 'chevron-down'} size={18} color={Colors.gray} />
          </TouchableOpacity>
          {expanded && items.map((item) => (
            <View key={item.id} style={styles.itemRow}>
              <Image source={{ uri: item.img }} style={styles.itemImg} />
              <View style={{ flex: 1 }}>
                <Text style={styles.itemName}>{item.name}</Text>
                <Text style={styles.itemVariant}>Taille: {item.size} · Qté: {item.qty}</Text>
              </View>
              <Text style={styles.itemPrice}>${(item.price * item.qty).toFixed(2)}</Text>
            </View>
          ))}
        </View>

        {/* Livraison — ✅ Met à jour le prix */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>🚚 Mode de livraison</Text>
          <View style={styles.deliveryGroup}>
            {DELIVERY.map((d) => (
              <TouchableOpacity
                key={d.id}
                style={[styles.deliveryCard, deliveryId === d.id && styles.deliveryCardOn]}
                onPress={() => {
                  hapticLight();
                  setDeliveryId(d.id);
                }}
              >
                <View style={[styles.delivIcon, { backgroundColor: deliveryId === d.id ? Colors.primary : Colors.lightGray }]}>
                  <Icon family="mci" name={d.icon} size={18} color={deliveryId === d.id ? Colors.white : Colors.gray} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={[styles.delivLabel, deliveryId === d.id && { color: Colors.primary }]}>
                    {d.label}
                  </Text>
                  <Text style={styles.delivSub}>{d.sub}</Text>
                </View>
                <Text style={[styles.delivPrice, d.price === 0 && { color: Colors.success }]}>
                  {d.price === 0 ? 'Gratuit' : `$${d.price.toFixed(2)}`}
                </Text>
                <View style={[styles.radio, deliveryId === d.id && styles.radioOn]}>
                  {deliveryId === d.id && <View style={styles.radioDot} />}
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Méthode de paiement */}
        <View style={styles.section}>
          <View style={styles.sectionRow}>
            <Text style={styles.sectionTitle}>💳 Méthode de paiement</Text>
            <TouchableOpacity onPress={() => { hapticLight(); router.push('/payment-method'); }}>
              <Text style={styles.changeText}>Changer</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.payCard}>
            <View style={[styles.payIcon, { backgroundColor: '#1A1F7118' }]}>
              <Icon family="mci" name="credit-card-outline" size={20} color="#1A1F71" />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.payLabel}>Visa</Text>
              <Text style={styles.paySub}>···· ···· ···· 4242</Text>
            </View>
            <Icon family="ion" name="checkmark-circle" size={22} color={Colors.success} />
          </View>
        </View>

        {/* Voucher — ✅ Connecté à VoucherContext */}
        <View style={styles.section}>
          <TouchableOpacity
            style={styles.voucherRow}
            onPress={() => { hapticLight(); router.push('/add-voucher'); }}
          >
            <Icon family="mci" name="ticket-percent-outline" size={22} color={Colors.primary} />
            <View style={{ flex: 1 }}>
              <Text style={styles.voucherLabel}>
                {activeVoucher ? `✅ Code : ${activeVoucher.code}` : 'Ajouter un code promo'}
              </Text>
              {activeVoucher && (
                <Text style={styles.voucherSub}>
                  Réduction de {activeVoucher.type === 'percent'
                    ? `${activeVoucher.discount}%`
                    : `$${activeVoucher.discount}`} appliquée
                </Text>
              )}
            </View>
            <Icon family="ion" name="chevron-forward" size={18} color={Colors.gray} />
          </TouchableOpacity>
        </View>

        {/* Récapitulatif — ✅ Prix réel */}
        <View style={styles.summaryCard}>
          <Text style={styles.summaryTitle}>Récapitulatif</Text>
          <View style={styles.sumRow}>
            <Text style={styles.sumLabel}>Sous-total</Text>
            <Text style={styles.sumVal}>${total.toFixed(2)}</Text>
          </View>
          {discount > 0 && (
            <View style={styles.sumRow}>
              <Text style={[styles.sumLabel, { color: Colors.success }]}>
                Réduction ({activeVoucher?.code})
              </Text>
              <Text style={[styles.sumVal, { color: Colors.success }]}>-${discount.toFixed(2)}</Text>
            </View>
          )}
          <View style={styles.sumRow}>
            <Text style={styles.sumLabel}>Livraison ({selectedDelivery.label})</Text>
            <Text style={[styles.sumVal, selectedDelivery.price === 0 && { color: Colors.success }]}>
              {selectedDelivery.price === 0 ? 'Gratuite' : `$${selectedDelivery.price.toFixed(2)}`}
            </Text>
          </View>
          <View style={[styles.sumRow, styles.totalRow]}>
            <Text style={styles.totalLabel}>Total</Text>
            <Text style={styles.totalVal}>${finalTotal.toFixed(2)}</Text>
          </View>
        </View>

        <View style={{ height: 120 }} />
      </ScrollView>

      {/* Bouton paiement */}
      <View style={styles.payWrap}>
        <View style={styles.secureRow}>
          <Icon family="ion" name="lock-closed" size={13} color={Colors.success} />
          <Text style={styles.secureText}>Paiement sécurisé SSL 256-bit</Text>
        </View>
        <TouchableOpacity style={styles.payBtn} onPress={handlePay}>
          <LinearGradient
            colors={[Colors.primary, '#6B8EFF']}
            start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}
            style={styles.payGrad}
          >
            <Icon family="ion" name="lock-closed" size={18} color={Colors.white} />
            <Text style={styles.payBtnText}>Payer ${finalTotal.toFixed(2)}</Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe:         { flex: 1, backgroundColor: '#F5F5F7' },
  header:       { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingVertical: 12, backgroundColor: Colors.white },
  backBtn:      { width: 40, height: 40, borderRadius: 20, backgroundColor: Colors.lightGray, justifyContent: 'center', alignItems: 'center' },
  title:        { fontFamily: Fonts.bold, fontSize: FontSizes.lg, color: Colors.black },
  section:      { backgroundColor: Colors.white, marginHorizontal: 16, marginTop: 12, borderRadius: 20, padding: 16 },
  sectionRow:   { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  sectionTitle: { fontFamily: Fonts.bold, fontSize: 15, color: Colors.black },
  changeText:   { fontFamily: Fonts.medium, fontSize: 13, color: Colors.primary },
  addressCard:  { flexDirection: 'row', alignItems: 'center', gap: 12 },
  addrIcon:     { width: 40, height: 40, borderRadius: 20, justifyContent: 'center', alignItems: 'center' },
  addrLabel:    { fontFamily: Fonts.semibold, fontSize: 14, color: Colors.black, marginBottom: 2 },
  addrText:     { fontFamily: Fonts.regular, fontSize: 13, color: Colors.gray },
  defaultBadge: { backgroundColor: Colors.primaryLight, paddingHorizontal: 8, paddingVertical: 4, borderRadius: 10 },
  defaultText:  { fontFamily: Fonts.bold, fontSize: 11, color: Colors.primary },
  addAddrBtn:   { flexDirection: 'row', alignItems: 'center', gap: 8, justifyContent: 'center', borderWidth: 2, borderStyle: 'dashed', borderColor: Colors.primary, borderRadius: 14, padding: 14 },
  addAddrText:  { fontFamily: Fonts.semibold, fontSize: 14, color: Colors.primary },
  itemRow:      { flexDirection: 'row', alignItems: 'center', gap: 10, marginTop: 10 },
  itemImg:      { width: 50, height: 50, borderRadius: 10, resizeMode: 'cover' },
  itemName:     { fontFamily: Fonts.medium, fontSize: 13, color: Colors.black },
  itemVariant:  { fontFamily: Fonts.regular, fontSize: 11, color: Colors.gray, marginTop: 2 },
  itemPrice:    { fontFamily: Fonts.bold, fontSize: 14, color: Colors.primary },
  deliveryGroup:{ gap: 10 },
  deliveryCard: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 14, borderRadius: 16, borderWidth: 2, borderColor: Colors.border, backgroundColor: Colors.lightGray },
  deliveryCardOn:{ borderColor: Colors.primary, backgroundColor: Colors.primaryLight },
  delivIcon:    { width: 40, height: 40, borderRadius: 20, justifyContent: 'center', alignItems: 'center' },
  delivLabel:   { fontFamily: Fonts.bold, fontSize: 14, color: Colors.black },
  delivSub:     { fontFamily: Fonts.regular, fontSize: 12, color: Colors.gray, marginTop: 2 },
  delivPrice:   { fontFamily: Fonts.bold, fontSize: 14, color: Colors.black },
  radio:        { width: 20, height: 20, borderRadius: 10, borderWidth: 2, borderColor: Colors.mediumGray, justifyContent: 'center', alignItems: 'center' },
  radioOn:      { borderColor: Colors.primary },
  radioDot:     { width: 10, height: 10, borderRadius: 5, backgroundColor: Colors.primary },
  payCard:      { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: Colors.lightGray, borderRadius: 14, padding: 14 },
  payIcon:      { width: 40, height: 40, borderRadius: 20, justifyContent: 'center', alignItems: 'center' },
  payLabel:     { fontFamily: Fonts.bold, fontSize: 14, color: Colors.black },
  paySub:       { fontFamily: Fonts.regular, fontSize: 12, color: Colors.gray, marginTop: 2 },
  voucherRow:   { flexDirection: 'row', alignItems: 'center', gap: 12 },
  voucherLabel: { fontFamily: Fonts.semibold, fontSize: 14, color: Colors.primary },
  voucherSub:   { fontFamily: Fonts.regular, fontSize: 12, color: Colors.success, marginTop: 2 },
  summaryCard:  { backgroundColor: Colors.white, marginHorizontal: 16, marginTop: 12, borderRadius: 20, padding: 20 },
  summaryTitle: { fontFamily: Fonts.bold, fontSize: FontSizes.md, color: Colors.black, marginBottom: 14 },
  sumRow:       { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 },
  sumLabel:     { fontFamily: Fonts.regular, fontSize: 14, color: Colors.gray },
  sumVal:       { fontFamily: Fonts.semibold, fontSize: 14, color: Colors.black },
  totalRow:     { paddingTop: 14, borderTopWidth: 1, borderTopColor: Colors.border, marginBottom: 0 },
  totalLabel:   { fontFamily: Fonts.bold, fontSize: 16, color: Colors.black },
  totalVal:     { fontFamily: Fonts.bold, fontSize: 22, color: Colors.primary },
  payWrap:      { position: 'absolute', bottom: 0, left: 0, right: 0, padding: 20, paddingBottom: 36, backgroundColor: Colors.white, borderTopWidth: 1, borderTopColor: Colors.border },
  secureRow:    { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 5, marginBottom: 10 },
  secureText:   { fontFamily: Fonts.regular, fontSize: 12, color: Colors.gray },
  payBtn:       { borderRadius: 28, overflow: 'hidden' },
  payGrad:      { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10, height: 58 },
  payBtnText:   { fontFamily: Fonts.bold, fontSize: 18, color: Colors.white },
});
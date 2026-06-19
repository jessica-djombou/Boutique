import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView,
  TouchableOpacity, Image,
} from 'react-native';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Icon }     from '@/components/ui/Icon';
import { useToast } from '@/components/ui/Toast';
import { hapticLight, hapticSuccess } from '@/utils/actions';
import { Colors } from '@/constants/Colors';
import { Fonts, FontSizes } from '@/constants/Typography';
import { IMAGES } from '@/constants/Images';
import { PRODUCTS } from '@/constants/Products';

const ORDER_STEPS = [
  { id: 1, label: 'Commande confirmée', sub: 'Aujourd\'hui 14:32', done: true, icon: 'checkmark-circle' },
  { id: 2, label: 'Paiement reçu',      sub: 'Aujourd\'hui 14:35', done: true, icon: 'card'            },
  { id: 3, label: 'En préparation',     sub: 'En cours...',         done: true, icon: 'cube'            },
  { id: 4, label: 'En livraison',       sub: 'Prévu demain',        done: false, icon: 'truck-outline', family: 'mci' },
  { id: 5, label: 'Livré',             sub: 'Dans 3-5 jours',      done: false, icon: 'home-outline',  family: 'mci' },
];

const ORDER_ITEMS = PRODUCTS.slice(0, 2);
const ORDER_NUM   = '#SH64466';

export default function OrderStatusScreen() {
  const toast = useToast();
  const [tab, setTab] = useState<'status' | 'details'>('status');

  // ✅ Support actif → Chat
  const handleSupport = () => {
    hapticLight();
    router.push('/chat');
  };

  // ✅ Reschedule actif
  const handleReschedule = () => {
    hapticLight();
    toast.info('Replanification', 'Un agent va te contacter pour replanifier la livraison');
  };

  // ✅ Rate → write-review (pas /reviews)
  const handleRate = () => {
    hapticSuccess();
    router.push('/write-review');
  };

  const currentStep = ORDER_STEPS.filter((s) => s.done).length;

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Icon name="arrow-back" size={22} color={Colors.black} />
        </TouchableOpacity>
        <Text style={styles.title}>Suivi de commande</Text>
        {/* ✅ Support actif */}
        <TouchableOpacity style={styles.supportBtn} onPress={handleSupport}>
          <Icon family="ion" name="chatbubble-ellipses-outline" size={22} color={Colors.primary} />
        </TouchableOpacity>
      </View>

      {/* Numéro commande */}
      <LinearGradient colors={[Colors.primary, '#6B8EFF']} style={styles.orderBanner}>
        <View>
          <Text style={styles.orderNumLabel}>Numéro de commande</Text>
          <Text style={styles.orderNum}>{ORDER_NUM}</Text>
        </View>
        <View style={styles.orderStatus}>
          <View style={styles.statusDot} />
          <Text style={styles.statusText}>En transit</Text>
        </View>
      </LinearGradient>

      {/* ETA */}
      <View style={styles.etaBanner}>
        <Icon family="mci" name="truck-fast-outline" size={22} color={Colors.primary} />
        <View style={{ flex: 1 }}>
          <Text style={styles.etaTitle}>Livraison estimée : Vendredi 20 Juin</Text>
          <Text style={styles.etaSub}>Express · 1-2 jours ouvrés</Text>
        </View>
        {/* ✅ Reschedule actif */}
        <TouchableOpacity style={styles.rescheduleBtn} onPress={handleReschedule}>
          <Text style={styles.rescheduleText}>Replanifier</Text>
        </TouchableOpacity>
      </View>

      {/* Tabs */}
      <View style={styles.tabs}>
        {(['status', 'details'] as const).map((t) => (
          <TouchableOpacity
            key={t}
            style={[styles.tab, tab === t && styles.tabOn]}
            onPress={() => { hapticLight(); setTab(t); }}
          >
            <Text style={[styles.tabText, tab === t && styles.tabTextOn]}>
              {t === 'status' ? 'Statut' : 'Détails'}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.body}>
        {tab === 'status' ? (
          <>
            {/* Timeline */}
            <View style={styles.timeline}>
              {ORDER_STEPS.map((step, i) => (
                <View key={step.id} style={styles.stepRow}>
                  <View style={styles.stepLeft}>
                    <View style={[
                      styles.stepDot,
                      step.done ? styles.stepDotDone : i === currentStep ? styles.stepDotCurrent : styles.stepDotPending,
                    ]}>
                      {step.done ? (
                        <Icon family="ion" name="checkmark" size={14} color={Colors.white} />
                      ) : i === currentStep ? (
                        <View style={styles.currentInner} />
                      ) : null}
                    </View>
                    {i < ORDER_STEPS.length - 1 && (
                      <View style={[styles.connector, step.done && styles.connectorDone]} />
                    )}
                  </View>
                  <View style={styles.stepContent}>
                    <Text style={[styles.stepLabel, step.done && styles.stepLabelDone, i === currentStep && styles.stepLabelCurrent]}>
                      {step.label}
                    </Text>
                    <Text style={styles.stepSub}>{step.sub}</Text>
                  </View>
                  <Icon
                    family={(step as any).family ?? 'ion'}
                    name={step.icon}
                    size={18}
                    color={step.done ? Colors.success : i === currentStep ? Colors.primary : Colors.border}
                  />
                </View>
              ))}
            </View>

            {/* Articles commandés */}
            <Text style={styles.sectionTitle}>Articles ({ORDER_ITEMS.length})</Text>
            {ORDER_ITEMS.map((item) => (
              <View key={item.id} style={styles.itemRow}>
                <Image source={{ uri: item.images[0] }} style={styles.itemImg} />
                <View style={{ flex: 1 }}>
                  <Text style={styles.itemName}>{item.name}</Text>
                  <Text style={styles.itemVariant}>{item.brand} · Taille M</Text>
                </View>
                <Text style={styles.itemPrice}>${item.price}</Text>
              </View>
            ))}

            {/* ✅ Rate → write-review */}
            <TouchableOpacity style={styles.rateCard} onPress={handleRate}>
              <View style={styles.rateLeft}>
                <Icon family="fa5" name="star" size={20} color="#FFB800" />
                <View>
                  <Text style={styles.rateTitle}>Évaluer ta commande</Text>
                  <Text style={styles.rateSub}>Partage ton expérience</Text>
                </View>
              </View>
              <Icon family="ion" name="chevron-forward" size={18} color={Colors.primary} />
            </TouchableOpacity>
          </>
        ) : (
          // Détails
          <View style={styles.detailsCard}>
            {[
              { label: 'Numéro commande', val: ORDER_NUM },
              { label: 'Date',            val: '18 Juin 2026' },
              { label: 'Méthode paiement',val: 'Visa ···· 4242' },
              { label: 'Sous-total',      val: `$${ORDER_ITEMS.reduce((s, p) => s + p.price, 0).toFixed(2)}` },
              { label: 'Livraison',       val: '$5.99' },
              { label: 'Total',           val: `$${(ORDER_ITEMS.reduce((s, p) => s + p.price, 0) + 5.99).toFixed(2)}` },
            ].map((row, i) => (
              <View key={i} style={[styles.detailRow, i < 5 && styles.detailRowBorder]}>
                <Text style={styles.detailLabel}>{row.label}</Text>
                <Text style={styles.detailVal}>{row.val}</Text>
              </View>
            ))}
          </View>
        )}
        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe:           { flex: 1, backgroundColor: Colors.white },
  header:         { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingVertical: 12 },
  backBtn:        { width: 40, height: 40, borderRadius: 20, backgroundColor: Colors.lightGray, justifyContent: 'center', alignItems: 'center' },
  title:          { fontFamily: Fonts.bold, fontSize: FontSizes.lg, color: Colors.black },
  supportBtn:     { width: 40, height: 40, borderRadius: 20, backgroundColor: Colors.primaryLight, justifyContent: 'center', alignItems: 'center' },
  orderBanner:    { marginHorizontal: 20, borderRadius: 18, padding: 18, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  orderNumLabel:  { fontFamily: Fonts.regular, fontSize: 12, color: 'rgba(255,255,255,0.8)' },
  orderNum:       { fontFamily: Fonts.bold, fontSize: 20, color: Colors.white },
  orderStatus:    { flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: 'rgba(255,255,255,0.2)', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 14 },
  statusDot:      { width: 8, height: 8, borderRadius: 4, backgroundColor: '#90EE90' },
  statusText:     { fontFamily: Fonts.bold, fontSize: 12, color: Colors.white },
  etaBanner:      { flexDirection: 'row', alignItems: 'center', gap: 12, marginHorizontal: 20, backgroundColor: Colors.primaryLight, borderRadius: 16, padding: 14, marginBottom: 8 },
  etaTitle:       { fontFamily: Fonts.bold, fontSize: 14, color: Colors.primary },
  etaSub:         { fontFamily: Fonts.regular, fontSize: 12, color: Colors.gray, marginTop: 2 },
  rescheduleBtn:  { backgroundColor: Colors.primary, paddingHorizontal: 12, paddingVertical: 7, borderRadius: 12 },
  rescheduleText: { fontFamily: Fonts.bold, fontSize: 12, color: Colors.white },
  tabs:           { flexDirection: 'row', marginHorizontal: 20, borderRadius: 14, backgroundColor: Colors.lightGray, padding: 4, marginBottom: 4 },
  tab:            { flex: 1, paddingVertical: 10, alignItems: 'center', borderRadius: 12 },
  tabOn:          { backgroundColor: Colors.white, shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 4, elevation: 2 },
  tabText:        { fontFamily: Fonts.medium, fontSize: 14, color: Colors.gray },
  tabTextOn:      { color: Colors.primary, fontFamily: Fonts.bold },
  body:           { paddingHorizontal: 20, paddingTop: 16 },
  timeline:       { marginBottom: 24 },
  stepRow:        { flexDirection: 'row', alignItems: 'flex-start', gap: 14, minHeight: 64 },
  stepLeft:       { alignItems: 'center', width: 32 },
  stepDot:        { width: 32, height: 32, borderRadius: 16, justifyContent: 'center', alignItems: 'center', zIndex: 1 },
  stepDotDone:    { backgroundColor: Colors.success },
  stepDotCurrent: { backgroundColor: Colors.primary },
  stepDotPending: { backgroundColor: Colors.lightGray, borderWidth: 2, borderColor: Colors.border },
  currentInner:   { width: 12, height: 12, borderRadius: 6, backgroundColor: Colors.primary },
  connector:      { flex: 1, width: 2, backgroundColor: Colors.border, marginVertical: 2 },
  connectorDone:  { backgroundColor: Colors.success },
  stepContent:    { flex: 1, paddingTop: 6 },
  stepLabel:      { fontFamily: Fonts.medium, fontSize: 14, color: Colors.gray },
  stepLabelDone:  { color: Colors.success, fontFamily: Fonts.bold },
  stepLabelCurrent:{ color: Colors.primary, fontFamily: Fonts.bold },
  stepSub:        { fontFamily: Fonts.regular, fontSize: 12, color: Colors.mediumGray, marginTop: 2 },
  sectionTitle:   { fontFamily: Fonts.bold, fontSize: FontSizes.md, color: Colors.black, marginBottom: 12 },
  itemRow:        { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: Colors.lightGray, borderRadius: 16, padding: 12, marginBottom: 10 },
  itemImg:        { width: 56, height: 56, borderRadius: 12, resizeMode: 'cover' },
  itemName:       { fontFamily: Fonts.semibold, fontSize: 14, color: Colors.black },
  itemVariant:    { fontFamily: Fonts.regular, fontSize: 12, color: Colors.gray, marginTop: 2 },
  itemPrice:      { fontFamily: Fonts.bold, fontSize: 15, color: Colors.primary },
  rateCard:       { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', backgroundColor: '#FFFBEC', borderRadius: 16, padding: 16, borderWidth: 1.5, borderColor: '#FFB800', marginTop: 12 },
  rateLeft:       { flexDirection: 'row', alignItems: 'center', gap: 12 },
  rateTitle:      { fontFamily: Fonts.bold, fontSize: 14, color: Colors.black },
  rateSub:        { fontFamily: Fonts.regular, fontSize: 12, color: Colors.gray, marginTop: 2 },
  detailsCard:    { backgroundColor: Colors.lightGray, borderRadius: 20, overflow: 'hidden' },
  detailRow:      { flexDirection: 'row', justifyContent: 'space-between', padding: 16 },
  detailRowBorder:{ borderBottomWidth: 1, borderBottomColor: Colors.border },
  detailLabel:    { fontFamily: Fonts.regular, fontSize: 14, color: Colors.gray },
  detailVal:      { fontFamily: Fonts.bold, fontSize: 14, color: Colors.black },
});
import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity,
} from 'react-native';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Icon } from '@/components/ui/Icon';
import { Colors } from '@/constants/Colors';
import { Fonts, FontSizes } from '@/constants/Typography';

type OrderState = 'to_receive' | 'in_progress' | 'delivered' | 'failed';

const STATUS_STEPS = [
  { id: 'ordered',   label: 'Order Placed',      icon: 'receipt',                family: 'mci',     time: 'Jun 12 · 10:30' },
  { id: 'confirmed', label: 'Order Confirmed',    icon: 'checkmark-circle',       family: 'ion',     time: 'Jun 12 · 10:45' },
  { id: 'packed',    label: 'Order Packed',       icon: 'package-variant-closed', family: 'mci',     time: 'Jun 12 · 14:00' },
  { id: 'shipped',   label: 'Shipped',            icon: 'truck-outline',          family: 'mci',     time: 'Jun 13 · 09:15' },
  { id: 'delivered', label: 'Out for Delivery',   icon: 'location-outline',       family: 'ion',     time: 'Jun 14 · 08:00' },
];

const FAILED_STEP = {
  id: 'failed', label: 'Delivery Attempt Failed', icon: 'truck-remove-outline', family: 'mci', time: 'Jun 14 · 14:30',
};

export default function OrderStatusScreen() {
  const [orderState, setOrderState] = useState<OrderState>('in_progress');

  const activeIdx = orderState === 'delivered' ? STATUS_STEPS.length
    : orderState === 'failed' ? 3
    : orderState === 'in_progress' ? 4
    : 3;

  return (
    <SafeAreaView style={styles.safe}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Icon name="arrow-back" size={22} color={Colors.black} />
        </TouchableOpacity>
        <View>
          <Text style={styles.title}>Track Order</Text>
          <Text style={styles.orderNum}>#SH48291</Text>
        </View>
        <TouchableOpacity style={styles.supportBtn}>
          <Icon family="ion" name="chatbubble-ellipses-outline" size={20} color={Colors.primary} />
        </TouchableOpacity>
      </View>

      {/* State tabs */}
      <View style={styles.tabsRow}>
        {([
          { key: 'to_receive',  label: 'To Receive', icon: 'time-outline' },
          { key: 'in_progress', label: 'In Transit',  icon: 'truck-outline' },
          { key: 'delivered',   label: 'Delivered',   icon: 'checkmark-circle-outline' },
          { key: 'failed',      label: 'Failed',      icon: 'alert-circle-outline' },
        ] as const).map((t) => (
          <TouchableOpacity
            key={t.key}
            style={[styles.tab, orderState === t.key && styles.tabOn]}
            onPress={() => setOrderState(t.key)}
          >
            <Icon
              family="ion"
              name={t.icon as any}
              size={16}
              color={orderState === t.key ? Colors.primary : Colors.gray}
            />
            <Text style={[styles.tabText, orderState === t.key && styles.tabTextOn]}>
              {t.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>

        {/* ETA Banner */}
        {orderState === 'in_progress' && (
          <View style={styles.etaBanner}>
            <Icon family="mci" name="truck-fast-outline" size={28} color={Colors.white} />
            <View>
              <Text style={styles.etaLabel}>Estimated Delivery</Text>
              <Text style={styles.etaDate}>Today, Jun 14 between 2PM – 5PM</Text>
            </View>
          </View>
        )}

        {orderState === 'delivered' && (
          <View style={[styles.etaBanner, { backgroundColor: Colors.success }]}>
            <Icon family="ion" name="checkmark-circle" size={28} color={Colors.white} />
            <View>
              <Text style={styles.etaLabel}>Delivered Successfully!</Text>
              <Text style={styles.etaDate}>Jun 14 at 3:42 PM</Text>
            </View>
          </View>
        )}

        {orderState === 'failed' && (
          <View style={[styles.etaBanner, { backgroundColor: Colors.danger }]}>
            <Icon family="mci" name="truck-remove-outline" size={28} color={Colors.white} />
            <View>
              <Text style={styles.etaLabel}>Delivery Attempt Failed</Text>
              <Text style={styles.etaDate}>We'll try again Jun 15</Text>
            </View>
          </View>
        )}

        {/* ─── Timeline ─── */}
        <View style={styles.timeline}>
          {STATUS_STEPS.map((step, i) => {
            const done    = i < activeIdx;
            const current = i === activeIdx - 1;
            return (
              <View key={step.id} style={styles.timelineRow}>
                {/* Line */}
                <View style={styles.timelineLeft}>
                  <View style={[
                    styles.timelineDot,
                    done    && styles.timelineDotDone,
                    current && styles.timelineDotCurrent,
                  ]}>
                    <Icon
                      family={step.family as any}
                      name={step.icon}
                      size={14}
                      color={done || current ? Colors.white : Colors.mediumGray}
                    />
                  </View>
                  {i < STATUS_STEPS.length - 1 && (
                    <View style={[styles.timelineLine, done && styles.timelineLineDone]} />
                  )}
                </View>
                {/* Content */}
                <View style={styles.timelineContent}>
                  <Text style={[styles.stepLabel, (done || current) && styles.stepLabelDone]}>
                    {step.label}
                  </Text>
                  <Text style={styles.stepTime}>{step.time}</Text>
                  {current && orderState === 'in_progress' && (
                    <View style={styles.currentBadge}>
                      <View style={styles.currentDot} />
                      <Text style={styles.currentText}>In progress</Text>
                    </View>
                  )}
                </View>
              </View>
            );
          })}

          {/* Failed step */}
          {orderState === 'failed' && (
            <View style={styles.timelineRow}>
              <View style={styles.timelineLeft}>
                <View style={[styles.timelineDot, styles.timelineDotFailed]}>
                  <Icon family="mci" name="truck-remove-outline" size={14} color={Colors.white} />
                </View>
              </View>
              <View style={styles.timelineContent}>
                <Text style={[styles.stepLabel, { color: Colors.danger }]}>{FAILED_STEP.label}</Text>
                <Text style={styles.stepTime}>{FAILED_STEP.time}</Text>
                <TouchableOpacity style={styles.rescheduleBtn}>
                  <Icon family="ion" name="calendar-outline" size={14} color={Colors.primary} />
                  <Text style={styles.rescheduleText}>Reschedule Delivery</Text>
                </TouchableOpacity>
              </View>
            </View>
          )}
        </View>

        {/* ─── Delivery address ─── */}
        <View style={styles.addressCard}>
          <View style={styles.addressHeader}>
            <Icon family="ion" name="location" size={18} color={Colors.primary} />
            <Text style={styles.addressTitle}>Delivery Address</Text>
          </View>
          <Text style={styles.addressText}>123 Main Street, Douala</Text>
          <Text style={styles.addressText}>Cameroon, 00237</Text>
        </View>

        {/* ─── Review option (Écran 58) ─── */}
        {orderState === 'delivered' && (
          <View style={styles.reviewPrompt}>
            <Icon family="fa5" name="star" size={22} color="#FFB800" />
            <View style={{ flex: 1 }}>
              <Text style={styles.reviewPromptTitle}>How was your order?</Text>
              <Text style={styles.reviewPromptSub}>Share your experience</Text>
            </View>
            <TouchableOpacity
              style={styles.reviewPromptBtn}
              onPress={() => router.push('/reviews')}
            >
              <Text style={styles.reviewPromptBtnText}>Rate</Text>
            </TouchableOpacity>
          </View>
        )}

        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe:              { flex: 1, backgroundColor: Colors.white },
  header:            { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingVertical: 12 },
  backBtn:           { width: 40, height: 40, borderRadius: 20, backgroundColor: Colors.lightGray, justifyContent: 'center', alignItems: 'center' },
  title:             { fontFamily: Fonts.bold, fontSize: FontSizes.lg, color: Colors.black },
  orderNum:          { fontFamily: Fonts.regular, fontSize: 13, color: Colors.gray },
  supportBtn:        { width: 40, height: 40, borderRadius: 20, backgroundColor: Colors.primaryLight, justifyContent: 'center', alignItems: 'center' },
  tabsRow:           { flexDirection: 'row', paddingHorizontal: 12, marginBottom: 16, gap: 4 },
  tab:               { flex: 1, alignItems: 'center', paddingVertical: 8, borderRadius: 12, gap: 3 },
  tabOn:             { backgroundColor: Colors.primaryLight },
  tabText:           { fontFamily: Fonts.medium, fontSize: 10, color: Colors.gray, textAlign: 'center' },
  tabTextOn:         { color: Colors.primary, fontFamily: Fonts.bold },
  scroll:            { paddingHorizontal: 20 },
  etaBanner:         { flexDirection: 'row', alignItems: 'center', gap: 14, backgroundColor: Colors.primary, borderRadius: 18, padding: 16, marginBottom: 24 },
  etaLabel:          { fontFamily: Fonts.semibold, fontSize: 13, color: 'rgba(255,255,255,0.85)' },
  etaDate:           { fontFamily: Fonts.bold, fontSize: 15, color: Colors.white, marginTop: 2 },
  timeline:          { marginBottom: 20 },
  timelineRow:       { flexDirection: 'row', gap: 16, minHeight: 70 },
  timelineLeft:      { alignItems: 'center', width: 36 },
  timelineDot:       { width: 36, height: 36, borderRadius: 18, backgroundColor: Colors.lightGray, justifyContent: 'center', alignItems: 'center', borderWidth: 2, borderColor: Colors.border },
  timelineDotDone:   { backgroundColor: Colors.success, borderColor: Colors.success },
  timelineDotCurrent:{ backgroundColor: Colors.primary, borderColor: Colors.primary },
  timelineDotFailed: { backgroundColor: Colors.danger, borderColor: Colors.danger },
  timelineLine:      { flex: 1, width: 2, backgroundColor: Colors.lightGray, marginVertical: 4 },
  timelineLineDone:  { backgroundColor: Colors.success },
  timelineContent:   { flex: 1, paddingTop: 6, paddingBottom: 16 },
  stepLabel:         { fontFamily: Fonts.medium, fontSize: 14, color: Colors.gray },
  stepLabelDone:     { color: Colors.black, fontFamily: Fonts.semibold },
  stepTime:          { fontFamily: Fonts.regular, fontSize: 12, color: Colors.gray, marginTop: 3 },
  currentBadge:      { flexDirection: 'row', alignItems: 'center', gap: 5, marginTop: 6 },
  currentDot:        { width: 8, height: 8, borderRadius: 4, backgroundColor: Colors.primary },
  currentText:       { fontFamily: Fonts.medium, fontSize: 12, color: Colors.primary },
  rescheduleBtn:     { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 8 },
  rescheduleText:    { fontFamily: Fonts.medium, fontSize: 13, color: Colors.primary },
  addressCard:       { backgroundColor: Colors.lightGray, borderRadius: 18, padding: 16, marginBottom: 16 },
  addressHeader:     { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 10 },
  addressTitle:      { fontFamily: Fonts.semibold, fontSize: 15, color: Colors.black },
  addressText:       { fontFamily: Fonts.regular, fontSize: 14, color: Colors.gray, marginBottom: 3 },
  reviewPrompt:      { flexDirection: 'row', alignItems: 'center', gap: 14, backgroundColor: '#FFFBEB', borderRadius: 18, padding: 16, borderWidth: 1.5, borderColor: '#FFB800' },
  reviewPromptTitle: { fontFamily: Fonts.bold, fontSize: 15, color: Colors.black },
  reviewPromptSub:   { fontFamily: Fonts.regular, fontSize: 12, color: Colors.gray, marginTop: 2 },
  reviewPromptBtn:   { backgroundColor: '#FFB800', paddingHorizontal: 18, paddingVertical: 10, borderRadius: 16 },
  reviewPromptBtnText: { fontFamily: Fonts.bold, fontSize: 13, color: Colors.white },
});
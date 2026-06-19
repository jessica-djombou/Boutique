import { Icon } from '@/components/ui/Icon';
import { Colors } from '@/constants/Colors';
import { IMAGES } from '@/constants/Images';
import { Fonts, FontSizes } from '@/constants/Typography';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React, { useState } from 'react';
import {
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const BADGES = [
  { id: '1', icon: 'shopping',           family: 'mci',  label: 'First Purchase',  unlocked: true  },
  { id: '2', icon: 'star',               family: 'fa5',  label: 'Top Reviewer',    unlocked: true  },
  { id: '3', icon: 'trophy-variant',     family: 'mci',  label: 'Gold Member',     unlocked: true  },
  { id: '4', icon: 'rocket-launch',      family: 'mci',  label: 'Trendsetter',     unlocked: false },
  { id: '5', icon: 'heart-multiple',     family: 'mci',  label: 'Wishlist Pro',    unlocked: false },
  { id: '6', icon: 'crown',             family: 'mci',  label: 'VIP Member',      unlocked: false },
];

const HISTORY = [
  { id: '1', pts: +150, label: 'Order #SH48291',    date: 'Jun 14', icon: 'bag-handle-outline', color: Colors.success },
  { id: '2', pts: +50,  label: 'Write a Review',     date: 'Jun 12', icon: 'star-outline',        color: '#FFB800' },
  { id: '3', pts: -100, label: 'Voucher redeemed',   date: 'Jun 10', icon: 'ticket-percent-outline', color: Colors.danger },
  { id: '4', pts: +200, label: 'Order #SH47103',    date: 'Jun 8',  icon: 'bag-handle-outline', color: Colors.success },
];

export default function RewardsScreen() {
  const [showReminder, setShowReminder] = useState(true);
  const POINTS = 1850;
  const NEXT   = 2000;
  const LEVEL  = 'Gold';
  const progress = POINTS / NEXT;

  return (
    <SafeAreaView style={styles.safe}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Icon name="arrow-back" size={22} color={Colors.black} />
        </TouchableOpacity>
        <Text style={styles.title}>My Rewards</Text>
        <TouchableOpacity onPress={() => router.push('/my-vouchers')}>
          <Icon family="mci" name="ticket-percent-outline" size={24} color={Colors.primary} />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* ── Écran 85 : Voucher Reminder ── */}
        {showReminder && (
          <View style={styles.reminder}>
            <Icon family="mci" name="alarm" size={22} color="#FF9500" />
            <View style={{ flex: 1 }}>
              <Text style={styles.reminderText}>Voucher expiring soon!</Text>
              <Text style={styles.reminderSub}>SUMMER20 expires in 3 days</Text>
            </View>
            <TouchableOpacity style={styles.useNowBtn} onPress={() => router.push('/my-vouchers')}>
              <Text style={styles.useNowText}>Use Now</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setShowReminder(false)}>
              <Icon family="ion" name="close" size={18} color={Colors.gray} />
            </TouchableOpacity>
          </View>
        )}

        {/* ── Écran 81 : Points Card ── */}
        <LinearGradient colors={['#1A3FCC', Colors.primary, '#6B8EFF']} style={styles.pointsCard}>
          <View style={styles.levelRow}>
            <View style={styles.levelBadge}>
              <Icon family="mci" name="crown" size={16} color="#FFB800" />
              <Text style={styles.levelText}>{LEVEL} Member</Text>
            </View>
            <Image source={{ uri: IMAGES.avatar }} style={styles.pointsAvatar} />
          </View>
          <Text style={styles.pointsNum}>{POINTS.toLocaleString()}</Text>
          <Text style={styles.pointsLabel}>Reward Points</Text>
          <View style={styles.progressWrap}>
            <View style={styles.progressTrack}>
              <View style={[styles.progressFill, { width: `${progress * 100}%` as any }]} />
            </View>
            <Text style={styles.progressText}>{NEXT - POINTS} pts to Platinum</Text>
          </View>
        </LinearGradient>

        {/* ── Écran 84 : Progress Details ── */}
        <View style={styles.statsGrid}>
          {[
            { icon: 'shopping-outline', family: 'mci', label: 'Orders',   val: '12' },
            { icon: 'star-outline',     family: 'ion', label: 'Reviews',  val: '8'  },
            { icon: 'gift-outline',     family: 'mci', label: 'Vouchers', val: '3'  },
            { icon: 'account-heart',    family: 'mci', label: 'Referrals',val: '2'  },
          ].map((s) => (
            <View key={s.label} style={styles.statBox}>
              <Icon family={s.family as any} name={s.icon} size={22} color={Colors.primary} />
              <Text style={styles.statVal}>{s.val}</Text>
              <Text style={styles.statLabel}>{s.label}</Text>
            </View>
          ))}
        </View>

        {/* Badges */}
        <Text style={styles.sectionTitle}>Achievements</Text>
        <View style={styles.badgesGrid}>
          {BADGES.map((b) => (
            <View key={b.id} style={[styles.badge, !b.unlocked && styles.badgeLocked]}>
              <View style={[styles.badgeIcon, !b.unlocked && styles.badgeIconLocked]}>
                <Icon family={b.family as any} name={b.icon} size={24}
                  color={b.unlocked ? Colors.primary : Colors.mediumGray} />
              </View>
              <Text style={[styles.badgeLabel, !b.unlocked && { color: Colors.mediumGray }]}>
                {b.label}
              </Text>
              {!b.unlocked && (
                <Icon family="ion" name="lock-closed" size={12} color={Colors.mediumGray} />
              )}
            </View>
          ))}
        </View>

        {/* Points History */}
        <Text style={styles.sectionTitle}>Points History</Text>
        {HISTORY.map((h) => (
          <View key={h.id} style={styles.historyRow}>
            <View style={[styles.historyIcon, { backgroundColor: h.color + '1A' }]}>
              <Icon family="ion" name={h.icon as any} size={18} color={h.color} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.historyLabel}>{h.label}</Text>
              <Text style={styles.historyDate}>{h.date}</Text>
            </View>
            <Text style={[styles.historyPts, { color: h.pts > 0 ? Colors.success : Colors.danger }]}>
              {h.pts > 0 ? '+' : ''}{h.pts} pts
            </Text>
          </View>
        ))}
        <View style={{ height: 32 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe:          { flex: 1, backgroundColor: Colors.white },
  header:        { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingVertical: 12 },
  backBtn:       { width: 40, height: 40, borderRadius: 20, backgroundColor: Colors.lightGray, justifyContent: 'center', alignItems: 'center' },
  title:         { fontFamily: Fonts.bold, fontSize: FontSizes.lg, color: Colors.black },
  reminder:      { flexDirection: 'row', alignItems: 'center', gap: 10, marginHorizontal: 20, backgroundColor: '#FFF8EC', borderRadius: 14, padding: 14, marginBottom: 16, borderWidth: 1, borderColor: '#FFD580' },
  reminderText:  { fontFamily: Fonts.semibold, fontSize: 14, color: Colors.black },
  reminderSub:   { fontFamily: Fonts.regular, fontSize: 12, color: Colors.gray },
  useNowBtn:     { backgroundColor: '#FF9500', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 10 },
  useNowText:    { fontFamily: Fonts.bold, fontSize: 12, color: Colors.white },
  pointsCard:    { marginHorizontal: 20, borderRadius: 24, padding: 24, marginBottom: 16 },
  levelRow:      { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  levelBadge:    { flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: 'rgba(255,255,255,0.2)', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20 },
  levelText:     { fontFamily: Fonts.bold, fontSize: 13, color: Colors.white },
  pointsAvatar:  { width: 44, height: 44, borderRadius: 22, borderWidth: 2, borderColor: Colors.white },
  pointsNum:     { fontFamily: Fonts.bold, fontSize: 52, color: Colors.white, lineHeight: 58 },
  pointsLabel:   { fontFamily: Fonts.regular, fontSize: 14, color: 'rgba(255,255,255,0.8)', marginBottom: 16 },
  progressWrap:  { gap: 6 },
  progressTrack: { height: 6, backgroundColor: 'rgba(255,255,255,0.3)', borderRadius: 3, overflow: 'hidden' },
  progressFill:  { height: '100%', backgroundColor: Colors.white, borderRadius: 3 },
  progressText:  { fontFamily: Fonts.regular, fontSize: 12, color: 'rgba(255,255,255,0.75)' },
  statsGrid:     { flexDirection: 'row', paddingHorizontal: 20, gap: 10, marginBottom: 20 },
  statBox:       { flex: 1, backgroundColor: Colors.lightGray, borderRadius: 16, alignItems: 'center', paddingVertical: 14, gap: 4 },
  statVal:       { fontFamily: Fonts.bold, fontSize: 20, color: Colors.black },
  statLabel:     { fontFamily: Fonts.regular, fontSize: 11, color: Colors.gray },
  sectionTitle:  { fontFamily: Fonts.bold, fontSize: FontSizes.md, color: Colors.black, paddingHorizontal: 20, marginBottom: 12 },
  badgesGrid:    { flexDirection: 'row', flexWrap: 'wrap', paddingHorizontal: 20, gap: 10, marginBottom: 20 },
  badge:         { width: '30%', alignItems: 'center', gap: 6, padding: 12, backgroundColor: Colors.lightGray, borderRadius: 16 },
  badgeLocked:   { opacity: 0.55 },
  badgeIcon:     { width: 48, height: 48, borderRadius: 24, backgroundColor: Colors.primaryLight, justifyContent: 'center', alignItems: 'center' },
  badgeIconLocked: { backgroundColor: Colors.border },
  badgeLabel:    { fontFamily: Fonts.medium, fontSize: 11, color: Colors.black, textAlign: 'center' },
  historyRow:    { flexDirection: 'row', alignItems: 'center', gap: 14, paddingHorizontal: 20, marginBottom: 14 },
  historyIcon:   { width: 44, height: 44, borderRadius: 22, justifyContent: 'center', alignItems: 'center' },
  historyLabel:  { fontFamily: Fonts.semibold, fontSize: 14, color: Colors.black },
  historyDate:   { fontFamily: Fonts.regular, fontSize: 12, color: Colors.gray, marginTop: 2 },
  historyPts:    { fontFamily: Fonts.bold, fontSize: 15 },
});
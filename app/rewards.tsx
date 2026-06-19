import { Icon } from '@/components/ui/Icon';
import { useToast } from '@/components/ui/Toast';
import { Colors } from '@/constants/Colors';
import { Fonts, FontSizes } from '@/constants/Typography';
import { hapticLight } from '@/utils/actions';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React, { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const HISTORY = [
  { id: '1', label: 'Commande #SH64466', pts: '+150', date: 'Aujourd\'hui', positive: true,  route: '/order-status' },
  { id: '2', label: 'Commande #SH64200', pts: '+200', date: 'Il y a 3 j',  positive: true,  route: '/order-status' },
  { id: '3', label: 'Voucher LOYAL10 utilisé', pts: '-50', date: 'Il y a 5 j',  positive: false, route: '/my-vouchers' },
  { id: '4', label: 'Commande #SH63981', pts: '+175', date: 'Il y a 2 sem', positive: true,  route: '/order-status' },
  { id: '5', label: 'Bonus inscription',     pts: '+100', date: 'Il y a 1 mois', positive: true, route: '/(tabs)/profile' },
];

const BADGES = [
  { id: '1', icon: '🛍️', label: 'First Buy',     sub: '1ère commande',      unlocked: true  },
  { id: '2', icon: '⭐', label: 'Reviewer',      sub: '5 avis laissés',     unlocked: true  },
  { id: '3', icon: '💎', label: 'Gold Member',   sub: '1000 pts cumulés',   unlocked: true  },
  { id: '4', icon: '🔥', label: 'Super Shopper', sub: '10 commandes',       unlocked: false },
  { id: '5', icon: '🚀', label: 'Platinum',      sub: '2000 pts cumulés',   unlocked: false },
  { id: '6', icon: '👑', label: 'VIP',           sub: '5000 pts cumulés',   unlocked: false },
];

const LEVELS = [
  { name: 'Silver',   min: 0,    max: 500,  color: '#C0C0C0' },
  { name: 'Gold',     min: 500,  max: 2000, color: '#FFB800' },
  { name: 'Platinum', min: 2000, max: 5000, color: '#6B8EFF' },
  { name: 'Diamond',  min: 5000, max: 9999, color: '#00C7BE' },
];

const USER_PTS = 1850;
const currentLevel = LEVELS.find((l) => USER_PTS >= l.min && USER_PTS < l.max)!;
const progress = (USER_PTS - currentLevel.min) / (currentLevel.max - currentLevel.min);

export default function RewardsScreen() {
  const toast = useToast();
  const [tab, setTab] = useState<'points' | 'badges'>('points');
  const [showReminder, setShowReminder] = useState(true);

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Icon name="arrow-back" size={22} color={Colors.black} />
        </TouchableOpacity>
        <Text style={styles.title}>Mes Récompenses</Text>
        {/* ✅ Voir vouchers actif */}
        <TouchableOpacity style={styles.voucherBtn} onPress={() => { hapticLight(); router.push('/my-vouchers'); }}>
          <Icon family="mci" name="ticket-percent-outline" size={22} color={Colors.primary} />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Hero Points */}
        <LinearGradient colors={['#FFB800', '#FF9500']} style={styles.hero}>
          <View style={styles.heroTop}>
            <View>
              <Text style={styles.heroLabel}>Tes points</Text>
              <Text style={styles.heroPoints}>{USER_PTS.toLocaleString()}</Text>
              <View style={styles.levelBadge}>
                <Icon family="mci" name="crown" size={14} color="#FFB800" />
                <Text style={styles.levelBadgeText}>{currentLevel.name} Member</Text>
              </View>
            </View>
            <View style={styles.heroRight}>
              <Text style={styles.crownEmoji}>👑</Text>
              <Text style={styles.heroSub}>
                {currentLevel.max - USER_PTS} pts → {LEVELS[LEVELS.indexOf(currentLevel) + 1]?.name ?? 'MAX'}
              </Text>
            </View>
          </View>
          {/* Barre progression */}
          <View style={styles.progressTrack}>
            <View style={[styles.progressFill, { width: `${progress * 100}%` as any }]} />
          </View>
          <View style={styles.progressLabels}>
            <Text style={styles.progressLabel}>{currentLevel.min} pts</Text>
            <Text style={styles.progressLabel}>{currentLevel.max} pts</Text>
          </View>
        </LinearGradient>

        {/* Reminder voucher */}
        {showReminder && (
          <View style={styles.reminder}>
            <Icon family="mci" name="ticket-percent-outline" size={18} color={Colors.primary} />
            <Text style={styles.reminderText}>Tu as 3 vouchers disponibles !</Text>
            <TouchableOpacity onPress={() => { hapticLight(); router.push('/my-vouchers'); }}>
              <Text style={styles.reminderCta}>Voir →</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setShowReminder(false)}>
              <Icon family="ion" name="close" size={16} color={Colors.gray} />
            </TouchableOpacity>
          </View>
        )}

        {/* Tabs */}
        <View style={styles.tabs}>
          {(['points', 'badges'] as const).map((t) => (
            <TouchableOpacity
              key={t}
              style={[styles.tab, tab === t && styles.tabOn]}
              onPress={() => { hapticLight(); setTab(t); }}
            >
              <Text style={[styles.tabText, tab === t && styles.tabTextOn]}>
                {t === 'points' ? '💰 Points' : '🏆 Badges'}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {tab === 'points' ? (
          <View>
            <Text style={styles.sectionTitle}>Historique des points</Text>
            {/* ✅ History rows — chaque row navigue */}
            {HISTORY.map((h) => (
              <TouchableOpacity
                key={h.id}
                style={styles.histRow}
                onPress={() => { hapticLight(); router.push(h.route as any); }}
              >
                <View style={[styles.histIcon, { backgroundColor: h.positive ? Colors.success + '18' : Colors.danger + '18' }]}>
                  <Icon
                    family="ion"
                    name={h.positive ? 'arrow-up-circle-outline' : 'arrow-down-circle-outline'}
                    size={20}
                    color={h.positive ? Colors.success : Colors.danger}
                  />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.histLabel}>{h.label}</Text>
                  <Text style={styles.histDate}>{h.date}</Text>
                </View>
                <Text style={[styles.histPts, { color: h.positive ? Colors.success : Colors.danger }]}>
                  {h.pts} pts
                </Text>
                <Icon family="ion" name="chevron-forward" size={14} color={Colors.mediumGray} />
              </TouchableOpacity>
            ))}
          </View>
        ) : (
          <View>
            <Text style={styles.sectionTitle}>Mes Badges</Text>
            <View style={styles.badgesGrid}>
              {/* ✅ Badges — chaque badge montre ses infos */}
              {BADGES.map((b) => (
                <TouchableOpacity
                  key={b.id}
                  style={[styles.badgeCard, !b.unlocked && styles.badgeCardLocked]}
                  onPress={() => {
                    hapticLight();
                    if (b.unlocked) {
                      toast.success(`Badge "${b.label}" 🏆`, b.sub);
                    } else {
                      toast.info(`Badge "${b.label}" 🔒`, `Condition : ${b.sub}`);
                    }
                  }}
                >
                  <Text style={[styles.badgeIcon, !b.unlocked && { opacity: 0.3 }]}>{b.icon}</Text>
                  <Text style={[styles.badgeLabel, !b.unlocked && styles.badgeLabelLocked]}>{b.label}</Text>
                  <Text style={styles.badgeSub}>{b.sub}</Text>
                  {b.unlocked ? (
                    <View style={styles.unlockedBadge}>
                      <Icon family="ion" name="checkmark" size={10} color={Colors.white} />
                    </View>
                  ) : (
                    <View style={styles.lockedBadge}>
                      <Icon family="ion" name="lock-closed" size={12} color={Colors.mediumGray} />
                    </View>
                  )}
                </TouchableOpacity>
              ))}
            </View>
          </View>
        )}
        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe:            { flex: 1, backgroundColor: Colors.white },
  header:          { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingVertical: 12 },
  backBtn:         { width: 40, height: 40, borderRadius: 20, backgroundColor: Colors.lightGray, justifyContent: 'center', alignItems: 'center' },
  title:           { fontFamily: Fonts.bold, fontSize: FontSizes.lg, color: Colors.black },
  voucherBtn:      { width: 40, height: 40, borderRadius: 20, backgroundColor: Colors.primaryLight, justifyContent: 'center', alignItems: 'center' },
  hero:            { marginHorizontal: 20, borderRadius: 24, padding: 22, marginBottom: 14 },
  heroTop:         { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 18 },
  heroLabel:       { fontFamily: Fonts.regular, fontSize: 13, color: 'rgba(255,255,255,0.85)', marginBottom: 4 },
  heroPoints:      { fontFamily: Fonts.bold, fontSize: 44, color: Colors.white, lineHeight: 50 },
  levelBadge:      { flexDirection: 'row', alignItems: 'center', gap: 5, backgroundColor: 'rgba(255,255,255,0.25)', alignSelf: 'flex-start', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 12, marginTop: 8 },
  levelBadgeText:  { fontFamily: Fonts.bold, fontSize: 12, color: Colors.white },
  heroRight:       { alignItems: 'center' },
  crownEmoji:      { fontSize: 44 },
  heroSub:         { fontFamily: Fonts.regular, fontSize: 11, color: 'rgba(255,255,255,0.8)', marginTop: 4, textAlign: 'center' },
  progressTrack:   { height: 8, backgroundColor: 'rgba(255,255,255,0.3)', borderRadius: 4, overflow: 'hidden' },
  progressFill:    { height: '100%', backgroundColor: Colors.white, borderRadius: 4 },
  progressLabels:  { flexDirection: 'row', justifyContent: 'space-between', marginTop: 6 },
  progressLabel:   { fontFamily: Fonts.regular, fontSize: 11, color: 'rgba(255,255,255,0.75)' },
  reminder:        { flexDirection: 'row', alignItems: 'center', gap: 10, marginHorizontal: 20, backgroundColor: Colors.primaryLight, borderRadius: 14, padding: 12, marginBottom: 8 },
  reminderText:    { flex: 1, fontFamily: Fonts.medium, fontSize: 13, color: Colors.primary },
  reminderCta:     { fontFamily: Fonts.bold, fontSize: 13, color: Colors.primary },
  tabs:            { flexDirection: 'row', marginHorizontal: 20, borderRadius: 14, backgroundColor: Colors.lightGray, padding: 4, marginBottom: 16 },
  tab:             { flex: 1, paddingVertical: 10, alignItems: 'center', borderRadius: 12 },
  tabOn:           { backgroundColor: Colors.white, shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 4, elevation: 2 },
  tabText:         { fontFamily: Fonts.medium, fontSize: 14, color: Colors.gray },
  tabTextOn:       { color: Colors.primary, fontFamily: Fonts.bold },
  sectionTitle:    { fontFamily: Fonts.bold, fontSize: FontSizes.md, color: Colors.black, paddingHorizontal: 20, marginBottom: 12 },
  histRow:         { flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 20, paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: Colors.lightGray },
  histIcon:        { width: 42, height: 42, borderRadius: 21, justifyContent: 'center', alignItems: 'center' },
  histLabel:       { fontFamily: Fonts.semibold, fontSize: 14, color: Colors.black },
  histDate:        { fontFamily: Fonts.regular, fontSize: 12, color: Colors.gray, marginTop: 2 },
  histPts:         { fontFamily: Fonts.bold, fontSize: 15 },
  badgesGrid:      { flexDirection: 'row', flexWrap: 'wrap', paddingHorizontal: 16, gap: 12 },
  badgeCard:       { width: '30%', alignItems: 'center', backgroundColor: Colors.lightGray, borderRadius: 18, padding: 16, position: 'relative' },
  badgeCardLocked: { opacity: 0.6 },
  badgeIcon:       { fontSize: 36, marginBottom: 8 },
  badgeLabel:      { fontFamily: Fonts.bold, fontSize: 12, color: Colors.black, textAlign: 'center' },
  badgeLabelLocked:{ color: Colors.gray },
  badgeSub:        { fontFamily: Fonts.regular, fontSize: 10, color: Colors.gray, textAlign: 'center', marginTop: 3 },
  unlockedBadge:   { position: 'absolute', top: 8, right: 8, width: 18, height: 18, borderRadius: 9, backgroundColor: Colors.success, justifyContent: 'center', alignItems: 'center' },
  lockedBadge:     { position: 'absolute', top: 8, right: 8, width: 18, height: 18, borderRadius: 9, backgroundColor: Colors.border, justifyContent: 'center', alignItems: 'center' },
});
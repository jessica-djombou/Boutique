import React from 'react';
import {
  View, Text, StyleSheet, ScrollView,
  TouchableOpacity, Image,
} from 'react-native';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Icon } from '@/components/ui/Icon';
import { Colors } from '@/constants/Colors';
import { Fonts, FontSizes } from '@/constants/Typography';

const LINKS = [
  { icon: 'document-text-outline', family: 'ion',    label: 'Terms of Service',    badge: null },
  { icon: 'shield-checkmark',      family: 'ion',    label: 'Privacy Policy',       badge: null },
  { icon: 'bug-outline',           family: 'ion',    label: 'Report a Bug',          badge: null },
  { icon: 'star-outline',          family: 'ion',    label: 'Rate Shoppe',           badge: null },
  { icon: 'share-social-outline',  family: 'ion',    label: 'Share with Friends',    badge: null },
  { icon: 'logo-github',           family: 'ion',    label: 'Open Source Licenses',  badge: null },
];

const SOCIALS = [
  { icon: 'logo-instagram', color: '#E1306C' },
  { icon: 'logo-twitter',   color: '#1DA1F2' },
  { icon: 'logo-facebook',  color: '#1877F2' },
  { icon: 'logo-youtube',   color: '#FF0000' },
];

export default function AboutScreen() {
  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Icon name="arrow-back" size={22} color={Colors.black} />
        </TouchableOpacity>
        <Text style={styles.title}>About</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* App card */}
        <LinearGradient colors={[Colors.primaryDark, Colors.primary, '#6B8EFF']} style={styles.appCard}>
          <View style={styles.appIconWrap}>
            <Icon family="ion" name="bag" size={44} color={Colors.primary} />
          </View>
          <Text style={styles.appName}>Shoppe</Text>
          <Text style={styles.appTagline}>Beautiful eCommerce for everyone</Text>
          <View style={styles.versionRow}>
            <View style={styles.versionChip}>
              <Text style={styles.versionText}>Version 1.0.0</Text>
            </View>
            <View style={styles.versionChip}>
              <Text style={styles.versionText}>SDK 54</Text>
            </View>
          </View>
        </LinearGradient>

        {/* Stats */}
        <View style={styles.statsRow}>
          {[
            { icon: 'download-outline', family: 'ion', val: '50K+', label: 'Downloads' },
            { icon: 'star',             family: 'fa5', val: '4.9',  label: 'Rating'    },
            { icon: 'people-outline',   family: 'ion', val: '20K+', label: 'Users'     },
          ].map((s) => (
            <View key={s.label} style={styles.statCard}>
              <Icon family={s.family as any} name={s.icon} size={20} color={Colors.primary} />
              <Text style={styles.statVal}>{s.val}</Text>
              <Text style={styles.statLabel}>{s.label}</Text>
            </View>
          ))}
        </View>

        {/* Links */}
        <View style={styles.section}>
          {LINKS.map((l, i) => (
            <TouchableOpacity key={l.label} style={[styles.linkRow, i < LINKS.length - 1 && styles.linkBorder]}>
              <View style={styles.linkIcon}>
                <Icon family={l.family as any} name={l.icon} size={18} color={Colors.primary} />
              </View>
              <Text style={styles.linkLabel}>{l.label}</Text>
              <Icon family="ion" name="chevron-forward" size={16} color={Colors.mediumGray} />
            </TouchableOpacity>
          ))}
        </View>

        {/* Social */}
        <Text style={styles.socialTitle}>Follow us</Text>
        <View style={styles.socialRow}>
          {SOCIALS.map((s) => (
            <TouchableOpacity key={s.icon} style={[styles.socialBtn, { backgroundColor: s.color + '15' }]}>
              <Icon family="ion" name={s.icon as any} size={26} color={s.color} />
            </TouchableOpacity>
          ))}
        </View>

        {/* Credits */}
        <View style={styles.credits}>
          <Text style={styles.creditsText}>Made with ❤️ using React Native & Expo SDK 54</Text>
          <Text style={styles.creditsText}>© 2025 Shoppe — All rights reserved</Text>
        </View>
        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe:        { flex: 1, backgroundColor: Colors.white },
  header:      { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingVertical: 12 },
  backBtn:     { width: 40, height: 40, borderRadius: 20, backgroundColor: Colors.lightGray, justifyContent: 'center', alignItems: 'center' },
  title:       { fontFamily: Fonts.bold, fontSize: FontSizes.lg, color: Colors.black },
  appCard:     { margin: 20, borderRadius: 28, alignItems: 'center', padding: 28 },
  appIconWrap: { width: 80, height: 80, borderRadius: 24, backgroundColor: Colors.white, justifyContent: 'center', alignItems: 'center', marginBottom: 14 },
  appName:     { fontFamily: Fonts.bold, fontSize: 32, color: Colors.white, letterSpacing: -0.5 },
  appTagline:  { fontFamily: Fonts.regular, fontSize: 14, color: 'rgba(255,255,255,0.8)', marginTop: 5, marginBottom: 16 },
  versionRow:  { flexDirection: 'row', gap: 8 },
  versionChip: { backgroundColor: 'rgba(255,255,255,0.2)', paddingHorizontal: 14, paddingVertical: 6, borderRadius: 20 },
  versionText: { fontFamily: Fonts.semibold, fontSize: 12, color: Colors.white },
  statsRow:    { flexDirection: 'row', gap: 12, paddingHorizontal: 20, marginBottom: 20 },
  statCard:    { flex: 1, backgroundColor: Colors.lightGray, borderRadius: 16, alignItems: 'center', paddingVertical: 16, gap: 5 },
  statVal:     { fontFamily: Fonts.bold, fontSize: 20, color: Colors.black },
  statLabel:   { fontFamily: Fonts.regular, fontSize: 11, color: Colors.gray },
  section:     { marginHorizontal: 20, backgroundColor: Colors.lightGray, borderRadius: 18, overflow: 'hidden', marginBottom: 20 },
  linkRow:     { flexDirection: 'row', alignItems: 'center', gap: 14, paddingHorizontal: 16, paddingVertical: 15 },
  linkBorder:  { borderBottomWidth: 1, borderBottomColor: Colors.border },
  linkIcon:    { width: 36, height: 36, borderRadius: 18, backgroundColor: Colors.primaryLight, justifyContent: 'center', alignItems: 'center' },
  linkLabel:   { flex: 1, fontFamily: Fonts.medium, fontSize: 15, color: Colors.black },
  socialTitle: { fontFamily: Fonts.bold, fontSize: FontSizes.md, color: Colors.black, paddingHorizontal: 20, marginBottom: 14 },
  socialRow:   { flexDirection: 'row', gap: 14, paddingHorizontal: 20, marginBottom: 24 },
  socialBtn:   { width: 54, height: 54, borderRadius: 27, justifyContent: 'center', alignItems: 'center' },
  credits:     { alignItems: 'center', gap: 4, paddingHorizontal: 20 },
  creditsText: { fontFamily: Fonts.regular, fontSize: 12, color: Colors.gray, textAlign: 'center' },
});
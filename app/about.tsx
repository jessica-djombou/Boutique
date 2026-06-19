import React from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity, Image,
} from 'react-native';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Icon }     from '@/components/ui/Icon';
import { openURL, rateApp, shareApp, hapticLight } from '@/utils/actions';
import { Colors } from '@/constants/Colors';
import { Fonts, FontSizes } from '@/constants/Typography';
import { IMAGES } from '@/constants/Images';

const LINKS = [
  { icon: 'document-text-outline',   label: 'Conditions d\'utilisation', onPress: () => openURL('https://shoppe.app/terms') },
  { icon: 'lock-closed-outline',     label: 'Politique de confidentialité', onPress: () => openURL('https://shoppe.app/privacy') },
  { icon: 'bug-outline',             label: 'Signaler un bug',           onPress: () => openURL('mailto:bugs@shoppe.app') },
  { icon: 'code-slash-outline',      label: 'Licences open source',      onPress: () => openURL('https://shoppe.app/licenses') },
];

const SOCIALS = [
  { icon: 'logo-instagram', label: 'Instagram', handle: '@shoppe',       color: '#E1306C', url: 'https://instagram.com/shoppe' },
  { icon: 'logo-twitter',   label: 'Twitter',   handle: '@shoppeapp',    color: '#1DA1F2', url: 'https://twitter.com/shoppeapp' },
  { icon: 'logo-facebook',  label: 'Facebook',  handle: 'Shoppe',        color: '#1877F2', url: 'https://facebook.com/shoppe' },
  { icon: 'logo-youtube',   label: 'YouTube',   handle: 'Shoppe Channel', color: '#FF0000', url: 'https://youtube.com/@shoppe' },
  { icon: 'logo-tiktok',    label: 'TikTok',    handle: '@shoppe',       color: '#000000', url: 'https://tiktok.com/@shoppe' },
];

export default function AboutScreen() {
  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Icon name="arrow-back" size={22} color={Colors.black} />
        </TouchableOpacity>
        <Text style={styles.title}>À propos</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Logo */}
        <LinearGradient colors={[Colors.primary, '#6B8EFF']} style={styles.heroGrad}>
          <View style={styles.logoWrap}>
            <Icon family="mci" name="shopping" size={48} color={Colors.white} />
          </View>
          <Text style={styles.appName}>Shoppe</Text>
          <Text style={styles.appSub}>L'app shopping de référence</Text>
          <View style={styles.versionBadge}>
            <Text style={styles.versionText}>v1.0.0 · Expo SDK 54</Text>
          </View>
        </LinearGradient>

        {/* Actions rapides */}
        <View style={styles.actionsRow}>
          {/* ✅ Rate actif */}
          <TouchableOpacity style={styles.actionCard} onPress={rateApp}>
            <Icon family="fa5" name="star" size={22} color="#FFB800" />
            <Text style={styles.actionLabel}>Noter l'app</Text>
          </TouchableOpacity>
          {/* ✅ Share actif */}
          <TouchableOpacity style={styles.actionCard} onPress={shareApp}>
            <Icon family="ion" name="share-social-outline" size={22} color={Colors.primary} />
            <Text style={styles.actionLabel}>Partager</Text>
          </TouchableOpacity>
          {/* ✅ Chat actif */}
          <TouchableOpacity style={styles.actionCard} onPress={() => router.push('/chat')}>
            <Icon family="ion" name="chatbubble-outline" size={22} color={Colors.success} />
            <Text style={styles.actionLabel}>Support</Text>
          </TouchableOpacity>
        </View>

        {/* Liens légaux — ✅ Tous actifs */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>⚖️ Légal</Text>
          <View style={styles.sectionCard}>
            {LINKS.map((l, i) => (
              <TouchableOpacity
                key={i}
                style={[styles.linkRow, i < LINKS.length - 1 && styles.linkRowBorder]}
                onPress={() => { hapticLight(); l.onPress(); }}
              >
                <Icon family="ion" name={l.icon as any} size={18} color={Colors.primary} />
                <Text style={styles.linkLabel}>{l.label}</Text>
                <Icon family="ion" name="open-outline" size={16} color={Colors.gray} />
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Réseaux sociaux — ✅ Tous actifs */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>🌐 Réseaux sociaux</Text>
          <View style={styles.sectionCard}>
            {SOCIALS.map((s, i) => (
              <TouchableOpacity
                key={i}
                style={[styles.socialRow, i < SOCIALS.length - 1 && styles.linkRowBorder]}
                onPress={() => { hapticLight(); openURL(s.url); }}
              >
                <View style={[styles.socialIcon, { backgroundColor: s.color + '18' }]}>
                  <Icon family="ion" name={s.icon as any} size={20} color={s.color} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.socialLabel}>{s.label}</Text>
                  <Text style={styles.socialHandle}>{s.handle}</Text>
                </View>
                <Icon family="ion" name="open-outline" size={16} color={Colors.gray} />
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Info */}
        <View style={styles.infoCard}>
          <Text style={styles.infoText}>
            🛍️ Shoppe est une application e-commerce moderne développée avec React Native & Expo SDK 54.
          </Text>
          <Text style={[styles.infoText, { marginTop: 8 }]}>
            Made with ❤️ by Shoppe Team · © 2026
          </Text>
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe:          { flex: 1, backgroundColor: '#F5F5F7' },
  header:        { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingVertical: 12, backgroundColor: Colors.white },
  backBtn:       { width: 40, height: 40, borderRadius: 20, backgroundColor: Colors.lightGray, justifyContent: 'center', alignItems: 'center' },
  title:         { fontFamily: Fonts.bold, fontSize: FontSizes.lg, color: Colors.black },
  heroGrad:      { alignItems: 'center', paddingVertical: 36, paddingHorizontal: 20 },
  logoWrap:      { width: 90, height: 90, borderRadius: 45, backgroundColor: 'rgba(255,255,255,0.2)', justifyContent: 'center', alignItems: 'center', marginBottom: 14 },
  appName:       { fontFamily: Fonts.bold, fontSize: 32, color: Colors.white, letterSpacing: -0.5 },
  appSub:        { fontFamily: Fonts.regular, fontSize: 14, color: 'rgba(255,255,255,0.8)', marginTop: 4 },
  versionBadge:  { backgroundColor: 'rgba(255,255,255,0.2)', paddingHorizontal: 14, paddingVertical: 6, borderRadius: 20, marginTop: 12 },
  versionText:   { fontFamily: Fonts.medium, fontSize: 12, color: Colors.white },
  actionsRow:    { flexDirection: 'row', gap: 12, marginHorizontal: 16, marginTop: 16, marginBottom: 4 },
  actionCard:    { flex: 1, alignItems: 'center', gap: 8, backgroundColor: Colors.white, borderRadius: 18, paddingVertical: 18, shadowColor: '#000', shadowOpacity: 0.04, shadowRadius: 6, elevation: 1 },
  actionLabel:   { fontFamily: Fonts.bold, fontSize: 12, color: Colors.black },
  section:       { marginHorizontal: 16, marginTop: 14 },
  sectionTitle:  { fontFamily: Fonts.semibold, fontSize: 12, color: Colors.gray, marginBottom: 6, marginLeft: 4 },
  sectionCard:   { backgroundColor: Colors.white, borderRadius: 18, overflow: 'hidden' },
  linkRow:       { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 16 },
  linkRowBorder: { borderBottomWidth: 1, borderBottomColor: Colors.lightGray },
  linkLabel:     { flex: 1, fontFamily: Fonts.semibold, fontSize: 14, color: Colors.black },
  socialRow:     { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 14 },
  socialIcon:    { width: 40, height: 40, borderRadius: 20, justifyContent: 'center', alignItems: 'center' },
  socialLabel:   { fontFamily: Fonts.semibold, fontSize: 14, color: Colors.black },
  socialHandle:  { fontFamily: Fonts.regular, fontSize: 12, color: Colors.gray, marginTop: 2 },
  infoCard:      { marginHorizontal: 16, marginTop: 14, backgroundColor: Colors.white, borderRadius: 18, padding: 18 },
  infoText:      { fontFamily: Fonts.regular, fontSize: 13, color: Colors.gray, lineHeight: 20, textAlign: 'center' },
});
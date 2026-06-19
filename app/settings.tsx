import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView, Image,
  TouchableOpacity, Switch,
} from 'react-native';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Icon }     from '@/components/ui/Icon';
import { useAuth }  from '@/store/AuthContext';
import { useToast } from '@/components/ui/Toast';
import { hapticLight, openURL, rateApp, shareApp } from '@/utils/actions';
import { Colors } from '@/constants/Colors';
import { Fonts, FontSizes } from '@/constants/Typography';
import { IMAGES } from '@/constants/Images';

export default function SettingsScreen() {
  const { user, logout } = useAuth();
  const toast = useToast();
  const [notifs,    setNotifs]    = useState(true);
  const [darkMode,  setDarkMode]  = useState(false);
  const [orderNotif, setOrderNotif] = useState(true);
  const [promoNotif, setPromoNotif] = useState(true);

  const SECTIONS = [
    {
      title: 'Mon compte',
      items: [
        { icon: 'person-outline',         family: 'ion', label: 'Modifier le profil',    sub: 'Nom, email, téléphone',       onPress: () => router.push('/settings-profile'),   },
        { icon: 'credit-card-outline',    family: 'mci', label: 'Mes cartes',            sub: 'Gérer mes moyens de paiement', onPress: () => router.push('/settings-cards'),     },
        { icon: 'map-marker-outline',     family: 'mci', label: 'Mes adresses',          sub: 'Adresses de livraison',        onPress: () => router.push('/manage-addresses'),   },
        { icon: 'bank-transfer',          family: 'mci', label: 'Historique paiements',  sub: 'Toutes mes transactions',      onPress: () => router.push('/payment-history'),    },
      ],
    },
    {
      title: 'Notifications',
      items: [
        {
          icon: 'notifications-outline', family: 'ion', label: 'Notifications push', sub: 'Activer/désactiver',
          toggle: true, value: notifs,
          onToggle: (v: boolean) => {
            setNotifs(v);
            toast.info(v ? 'Notifications activées' : 'Notifications désactivées');
          },
        },
        {
          icon: 'cube-outline', family: 'ion', label: 'Notifications commandes', sub: 'Livraison, annulation...',
          toggle: true, value: orderNotif,
          onToggle: (v: boolean) => setOrderNotif(v),
        },
        {
          icon: 'pricetag-outline', family: 'ion', label: 'Offres promotionnelles', sub: 'Flash sales, vouchers...',
          toggle: true, value: promoNotif,
          onToggle: (v: boolean) => setPromoNotif(v),
        },
      ],
    },
    {
      title: 'Préférences',
      items: [
        {
          icon: 'moon-outline', family: 'ion', label: 'Mode sombre', sub: 'Thème sombre',
          toggle: true, value: darkMode,
          onToggle: (v: boolean) => {
            setDarkMode(v);
            toast.info(v ? 'Mode sombre activé' : 'Mode clair activé', 'Fonctionnalité bientôt disponible');
          },
        },
        { icon: 'earth-outline',   family: 'mci', label: 'Langue',  sub: 'Français',  onPress: () => { hapticLight(); router.push({ pathname: '/choose-options', params: { type: 'language' } }); } },
        { icon: 'cash-multiple',   family: 'mci', label: 'Devise',  sub: 'USD ($)',    onPress: () => { hapticLight(); router.push({ pathname: '/choose-options', params: { type: 'currency' } }); } },
      ],
    },
    {
      title: 'Support & Légal',
      items: [
        // ✅ Tous les handlers actifs
        { icon: 'lock-closed-outline', family: 'ion', label: 'Confidentialité',   sub: 'Politique de confidentialité', onPress: () => openURL('https://shoppe.app/privacy') },
        { icon: 'help-circle-outline', family: 'ion', label: 'Centre d\'aide',    sub: 'FAQ et support',               onPress: () => router.push('/about')                     },
        { icon: 'document-text-outline', family: 'ion', label: 'CGU',            sub: 'Conditions d\'utilisation',    onPress: () => openURL('https://shoppe.app/terms')       },
        { icon: 'star-outline',        family: 'ion', label: 'Noter l\'app',      sub: 'Donne-nous ton avis !',        onPress: () => rateApp()                                 },
        { icon: 'share-social-outline', family: 'ion', label: 'Partager Shoppe', sub: 'Inviter des amis',             onPress: () => shareApp()                                },
        { icon: 'information-circle-outline', family: 'ion', label: 'À propos', sub: 'Version 1.0.0',                onPress: () => router.push('/about')                     },
      ],
    },
    {
      title: 'Compte',
      items: [
        { icon: 'trash-outline', family: 'ion', label: 'Supprimer le compte', sub: 'Action irréversible', onPress: () => { hapticLight(); router.push('/delete-account'); }, danger: true },
      ],
    },
  ];

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Icon name="arrow-back" size={22} color={Colors.black} />
        </TouchableOpacity>
        <Text style={styles.title}>Paramètres</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Carte profil */}
        <TouchableOpacity
          style={styles.profileCard}
          onPress={() => { hapticLight(); router.push('/settings-profile'); }}
        >
          <Image source={{ uri: user?.avatar ?? IMAGES.avatar }} style={styles.avatar} />
          <View style={{ flex: 1 }}>
            <Text style={styles.profileName}>{user?.firstName ?? 'Utilisateur'}</Text>
            <Text style={styles.profileEmail}>{user?.email ?? 'mon@email.com'}</Text>
            <View style={styles.goldBadge}>
              <Icon family="mci" name="crown" size={12} color="#FFB800" />
              <Text style={styles.goldText}>Gold Member · 1850 pts</Text>
            </View>
          </View>
          <Icon family="ion" name="chevron-forward" size={20} color={Colors.gray} />
        </TouchableOpacity>

        {/* Sections */}
        {SECTIONS.map((section, si) => (
          <View key={si} style={styles.section}>
            <Text style={styles.sectionTitle}>{section.title}</Text>
            <View style={styles.sectionCard}>
              {section.items.map((item: any, ii) => (
                <TouchableOpacity
                  key={ii}
                  style={[styles.row, ii < section.items.length - 1 && styles.rowBorder]}
                  onPress={item.toggle ? undefined : item.onPress}
                  activeOpacity={item.toggle ? 1 : 0.7}
                >
                  <View style={[styles.rowIcon, { backgroundColor: item.danger ? '#FFF0F0' : Colors.primaryLight }]}>
                    <Icon
                      family={item.family}
                      name={item.icon}
                      size={18}
                      color={item.danger ? Colors.danger : Colors.primary}
                    />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={[styles.rowLabel, item.danger && { color: Colors.danger }]}>
                      {item.label}
                    </Text>
                    {item.sub && <Text style={styles.rowSub}>{item.sub}</Text>}
                  </View>
                  {item.toggle ? (
                    <Switch
                      value={item.value}
                      onValueChange={item.onToggle}
                      trackColor={{ false: Colors.border, true: Colors.primary }}
                      thumbColor={Colors.white}
                    />
                  ) : (
                    <Icon family="ion" name="chevron-forward" size={16} color={Colors.mediumGray} />
                  )}
                </TouchableOpacity>
              ))}
            </View>
          </View>
        ))}

        {/* Déconnexion */}
        <TouchableOpacity
          style={styles.logoutBtn}
          onPress={() => {
            hapticLight();
            logout();
            router.replace('/(auth)');
          }}
        >
          <Icon family="ion" name="log-out-outline" size={20} color={Colors.danger} />
          <Text style={styles.logoutText}>Se déconnecter</Text>
        </TouchableOpacity>

        <Text style={styles.version}>Shoppe v1.0.0 · Expo SDK 54</Text>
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
  profileCard:   { flexDirection: 'row', alignItems: 'center', gap: 14, margin: 16, backgroundColor: Colors.white, borderRadius: 20, padding: 16, shadowColor: '#000', shadowOpacity: 0.04, shadowRadius: 8, elevation: 2 },
  avatar:        { width: 64, height: 64, borderRadius: 32, borderWidth: 2.5, borderColor: Colors.primaryLight },
  profileName:   { fontFamily: Fonts.bold, fontSize: 17, color: Colors.black },
  profileEmail:  { fontFamily: Fonts.regular, fontSize: 13, color: Colors.gray, marginTop: 2 },
  goldBadge:     { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 6 },
  goldText:      { fontFamily: Fonts.medium, fontSize: 11, color: '#FF9500' },
  section:       { marginHorizontal: 16, marginBottom: 8 },
  sectionTitle:  { fontFamily: Fonts.semibold, fontSize: 12, color: Colors.gray, marginBottom: 6, marginLeft: 4 },
  sectionCard:   { backgroundColor: Colors.white, borderRadius: 18, overflow: 'hidden' },
  row:           { flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 16, paddingVertical: 14 },
  rowBorder:     { borderBottomWidth: 1, borderBottomColor: Colors.lightGray },
  rowIcon:       { width: 38, height: 38, borderRadius: 19, justifyContent: 'center', alignItems: 'center' },
  rowLabel:      { fontFamily: Fonts.semibold, fontSize: 14, color: Colors.black },
  rowSub:        { fontFamily: Fonts.regular, fontSize: 12, color: Colors.gray, marginTop: 2 },
  logoutBtn:     { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10, marginHorizontal: 16, marginTop: 8, marginBottom: 12, backgroundColor: '#FFF0F0', borderRadius: 16, paddingVertical: 16, borderWidth: 1.5, borderColor: Colors.danger + '30' },
  logoutText:    { fontFamily: Fonts.bold, fontSize: 15, color: Colors.danger },
  version:       { fontFamily: Fonts.regular, fontSize: 11, color: Colors.mediumGray, textAlign: 'center' },
});
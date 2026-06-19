import { Icon } from '@/components/ui/Icon';
import { Colors } from '@/constants/Colors';
import { IMAGES } from '@/constants/Images';
import { Fonts } from '@/constants/Typography';
import { useAuth } from '@/store/AuthContext';
import { useCart } from '@/store/CartContext';
import { useWishlist } from '@/store/WishlistContext';
import { hapticLight } from '@/utils/actions';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React, { useEffect, useRef } from 'react';
import {
    Animated,
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// ── Types ────────────────────────────────────────────
type NavItem = {
  icon: string;
  family?: string;
  label: string;
  sub?: string;
  route: string;
  color: string;
  badge?: number | string;
};

// ── Sections de navigation ────────────────────────────
const SECTIONS: { title: string; items: NavItem[] }[] = [
  {
    title: '🛍️ Mes Achats',
    items: [
      { icon: 'receipt',              family: 'mci', label: 'Mes Commandes',       sub: 'Voir toutes mes commandes',    route: '/(tabs)/orders',     color: Colors.primary    },
      { icon: 'truck-fast-outline',   family: 'mci', label: 'Suivre une commande', sub: 'Statut de livraison en direct', route: '/order-status',      color: Colors.success    },
      { icon: 'star-outline',         family: 'ion', label: 'Laisser un avis',     sub: 'Évaluer mes achats',           route: '/write-review',      color: '#FFB800'         },
      { icon: 'history',              family: 'mci', label: 'Vus récemment',       sub: 'Reprendre là où j\'ai arrêté', route: '/recently-viewed',   color: '#8B5CF6'         },
    ],
  },
  {
    title: '💳 Paiement & Livraison',
    items: [
      { icon: 'credit-card-outline',  family: 'mci', label: 'Mes Cartes',         sub: 'Gérer mes moyens de paiement', route: '/settings-cards',    color: Colors.primary    },
      { icon: 'bank-transfer',        family: 'mci', label: 'Historique paiements',sub: 'Toutes mes transactions',      route: '/payment-history',   color: '#00C7BE'         },
      { icon: 'map-marker-outline',   family: 'mci', label: 'Mes Adresses',       sub: 'Gérer mes adresses de livraison', route: '/manage-addresses', color: Colors.danger   },
    ],
  },
  {
    title: '🎁 Récompenses',
    items: [
      { icon: 'crown',                family: 'mci', label: 'Mes Points',         sub: '1850 pts — Niveau Gold',       route: '/rewards',           color: '#FFB800', badge: 'Gold' },
      { icon: 'ticket-percent-outline',family: 'mci',label: 'Mes Vouchers',       sub: '3 vouchers disponibles',       route: '/my-vouchers',       color: Colors.success, badge: 3 },
    ],
  },
  {
    title: '💬 Support',
    items: [
      { icon: 'chatbubble-ellipses',  family: 'ion', label: 'Chat Support',       sub: 'Parler à un agent',            route: '/chat',              color: Colors.primary    },
      { icon: 'help-circle-outline',  family: 'ion', label: 'Centre d\'aide',     sub: 'FAQ et assistance',            route: '/about',             color: '#8B5CF6'         },
    ],
  },
  {
    title: '⚙️ Préférences',
    items: [
      { icon: 'earth-outline',        family: 'mci', label: 'Langue',            sub: 'Français',                     route: '/choose-options',    color: '#00C7BE', },
      { icon: 'cash-multiple',        family: 'mci', label: 'Devise',            sub: 'USD ($)',                      route: '/choose-options',    color: Colors.success    },
      { icon: 'resize-outline',       family: 'ion', label: 'Guide des tailles', sub: 'Trouver sa taille',            route: '/size-guide',        color: Colors.primary    },
    ],
  },
  {
    title: '🔧 Compte',
    items: [
      { icon: 'person-outline',       family: 'ion', label: 'Modifier le profil', sub: 'Nom, email, téléphone',       route: '/settings-profile',  color: Colors.primary    },
      { icon: 'settings-outline',     family: 'ion', label: 'Paramètres',        sub: 'Tous les paramètres',          route: '/settings',          color: Colors.gray       },
      { icon: 'information-circle',   family: 'ion', label: 'À propos',          sub: 'Version 1.0.0',               route: '/about',             color: '#8B5CF6'         },
      { icon: 'trash-outline',        family: 'ion', label: 'Supprimer le compte',sub: 'Action irréversible',         route: '/delete-account',    color: Colors.danger     },
    ],
  },
];

// ── Composant NavRow ──────────────────────────────────
function NavRow({
  item,
  isLast,
  delay,
}: {
  item: NavItem;
  isLast: boolean;
  delay: number;
}) {
  const slideAnim = useRef(new Animated.Value(30)).current;
  const fadeAnim  = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1, duration: 300, delay, useNativeDriver: true,
      }),
      Animated.spring(slideAnim, {
        toValue: 0, tension: 70, friction: 8, delay, useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const handlePress = () => {
    hapticLight();
    Animated.sequence([
      Animated.timing(scaleAnim, { toValue: 0.97, duration: 80, useNativeDriver: true }),
      Animated.timing(scaleAnim, { toValue: 1,    duration: 80, useNativeDriver: true }),
    ]).start(() => {
      // Passer le type pour choose-options
      if (item.route === '/choose-options') {
        router.push({ pathname: '/choose-options', params: { type: item.label.toLowerCase().includes('langue') ? 'language' : 'currency' } });
      } else {
        router.push(item.route as any);
      }
    });
  };

  return (
    <Animated.View
      style={{
        opacity: fadeAnim,
        transform: [{ translateX: slideAnim }, { scale: scaleAnim }],
      }}
    >
      <TouchableOpacity
        style={[styles.navRow, isLast && styles.navRowLast]}
        onPress={handlePress}
        activeOpacity={0.85}
      >
        {/* Icône colorée */}
        <View style={[styles.navIcon, { backgroundColor: item.color + '18' }]}>
          <Icon
            family={item.family as any ?? 'ion'}
            name={item.icon}
            size={20}
            color={item.color}
          />
        </View>

        {/* Texte */}
        <View style={styles.navText}>
          <Text style={styles.navLabel}>{item.label}</Text>
          {item.sub && (
            <Text style={styles.navSub} numberOfLines={1}>{item.sub}</Text>
          )}
        </View>

        {/* Badge */}
        {item.badge !== undefined && (
          <View style={[styles.navBadge, { backgroundColor: item.color }]}>
            <Text style={styles.navBadgeText}>
              {typeof item.badge === 'number' ? item.badge : item.badge}
            </Text>
          </View>
        )}

        {/* Flèche */}
        <Icon family="ion" name="chevron-forward" size={16} color={Colors.mediumGray} />
      </TouchableOpacity>
    </Animated.View>
  );
}

// ══════════════════════════════════════════════════════
//  ÉCRAN PROFIL
// ══════════════════════════════════════════════════════
export default function ProfileScreen() {
  const { user, logout } = useAuth();
  const { itemCount }    = useCart();
  const { count }        = useWishlist();

  const heroAnim = useRef(new Animated.Value(-20)).current;
  const heroFade = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(heroFade, { toValue: 1, duration: 500, useNativeDriver: true }),
      Animated.spring(heroAnim, { toValue: 0, tension: 60, friction: 8, useNativeDriver: true }),
    ]).start();
  }, []);

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView showsVerticalScrollIndicator={false}>

        {/* ── Hero Profil ── */}
        <Animated.View
          style={{
            opacity: heroFade,
            transform: [{ translateY: heroAnim }],
          }}
        >
          <LinearGradient
            colors={[Colors.primaryDark, Colors.primary, '#6B8EFF']}
            style={styles.hero}
          >
            {/* Avatar + édition */}
            <TouchableOpacity
              style={styles.avatarWrap}
              onPress={() => { hapticLight(); router.push('/settings-profile'); }}
            >
              <Image
                source={{ uri: user?.avatar ?? IMAGES.avatar }}
                style={styles.avatar}
              />
              <View style={styles.editBadge}>
                <Icon family="feather" name="edit-2" size={11} color={Colors.white} />
              </View>
            </TouchableOpacity>

            {/* Nom + email */}
            <Text style={styles.heroName}>{user?.firstName ?? 'Utilisateur'}</Text>
            <Text style={styles.heroEmail}>{user?.email ?? ''}</Text>

            {/* Niveau */}
            <View style={styles.levelBadge}>
              <Icon family="mci" name="crown" size={13} color="#FFB800" />
              <Text style={styles.levelText}>Gold Member • 1850 pts</Text>
            </View>

            {/* Stats rapides */}
            <View style={styles.statsRow}>
              {[
                { val: itemCount,  label: 'Panier',   icon: 'bag-outline',   route: '/(tabs)/cart'    },
                { val: count,      label: 'Favoris',  icon: 'heart-outline', route: '/(tabs)/wishlist'},
                { val: 12,         label: 'Commandes',icon: 'receipt-outline',route:'/(tabs)/orders'  },
                { val: 3,          label: 'Vouchers', icon: 'ticket-percent-outline', family: 'mci', route: '/my-vouchers' },
              ].map((s) => (
                <TouchableOpacity
                  key={s.label}
                  style={styles.stat}
                  onPress={() => { hapticLight(); router.push(s.route as any); }}
                >
                  <Icon
                    family={(s as any).family ?? 'ion'}
                    name={s.icon}
                    size={18}
                    color="rgba(255,255,255,0.85)"
                  />
                  <Text style={styles.statVal}>{s.val}</Text>
                  <Text style={styles.statLabel}>{s.label}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </LinearGradient>
        </Animated.View>

        {/* ── Accès Rapide ── */}
        <View style={styles.quickRow}>
          {[
            { icon: 'storefront-outline',   label: 'Shop',      route: '/(tabs)/shop',    color: Colors.primary },
            { icon: 'flash-outline',        label: 'Flash Sale', route: '/flash-sale',     color: Colors.danger  },
            { icon: 'play-circle-outline',  label: 'Live',      route: '/live',            color: '#FF2D78'      },
            { icon: 'chatbubble-ellipses-outline', label: 'Chat', route: '/chat',          color: Colors.success },
          ].map((q, i) => (
            <TouchableOpacity
              key={i}
              style={styles.quickBtn}
              onPress={() => { hapticLight(); router.push(q.route as any); }}
            >
              <View style={[styles.quickIcon, { backgroundColor: q.color + '18' }]}>
                <Icon family="ion" name={q.icon as any} size={20} color={q.color} />
              </View>
              <Text style={styles.quickLabel}>{q.label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* ── Sections de navigation ── */}
        {SECTIONS.map((section, sIdx) => (
          <View key={sIdx} style={styles.section}>
            <Text style={styles.sectionTitle}>{section.title}</Text>
            <View style={styles.sectionCard}>
              {section.items.map((item, iIdx) => (
                <NavRow
                  key={item.label}
                  item={item}
                  isLast={iIdx === section.items.length - 1}
                  delay={sIdx * 50 + iIdx * 40}
                />
              ))}
            </View>
          </View>
        ))}

        {/* ── Bouton Déconnexion ── */}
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

        <Text style={styles.version}>Shoppe v1.0.0 · SDK 54 · Expo Router v4</Text>

        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe:          { flex: 1, backgroundColor: '#F5F5F7' },

  // ── Hero ──
  hero:          { paddingTop: 28, paddingBottom: 28, paddingHorizontal: 24, alignItems: 'center' },
  avatarWrap:    { position: 'relative', marginBottom: 12 },
  avatar:        { width: 90, height: 90, borderRadius: 45, borderWidth: 3, borderColor: 'rgba(255,255,255,0.6)' },
  editBadge:     { position: 'absolute', bottom: 0, right: 0, width: 26, height: 26, borderRadius: 13, backgroundColor: Colors.primary, justifyContent: 'center', alignItems: 'center', borderWidth: 2, borderColor: Colors.white },
  heroName:      { fontFamily: Fonts.bold, fontSize: 22, color: Colors.white, marginBottom: 4 },
  heroEmail:     { fontFamily: Fonts.regular, fontSize: 13, color: 'rgba(255,255,255,0.8)', marginBottom: 10 },
  levelBadge:    { flexDirection: 'row', alignItems: 'center', gap: 5, backgroundColor: 'rgba(255,255,255,0.15)', paddingHorizontal: 14, paddingVertical: 6, borderRadius: 20, marginBottom: 20 },
  levelText:     { fontFamily: Fonts.bold, fontSize: 12, color: Colors.white },
  statsRow:      { flexDirection: 'row', gap: 12, width: '100%' },
  stat:          { flex: 1, alignItems: 'center', backgroundColor: 'rgba(255,255,255,0.12)', borderRadius: 14, paddingVertical: 10, gap: 3 },
  statVal:       { fontFamily: Fonts.bold, fontSize: 18, color: Colors.white },
  statLabel:     { fontFamily: Fonts.regular, fontSize: 10, color: 'rgba(255,255,255,0.8)' },

  // ── Accès rapide ──
  quickRow:      { flexDirection: 'row', gap: 10, marginHorizontal: 16, marginTop: 16, marginBottom: 8 },
  quickBtn:      { flex: 1, alignItems: 'center', gap: 6, backgroundColor: Colors.white, borderRadius: 16, paddingVertical: 12, shadowColor: '#000', shadowOpacity: 0.04, shadowRadius: 6, elevation: 1 },
  quickIcon:     { width: 40, height: 40, borderRadius: 20, justifyContent: 'center', alignItems: 'center' },
  quickLabel:    { fontFamily: Fonts.medium, fontSize: 11, color: Colors.black },

  // ── Sections ──
  section:       { marginHorizontal: 16, marginBottom: 10 },
  sectionTitle:  { fontFamily: Fonts.semibold, fontSize: 12, color: Colors.gray, marginBottom: 6, marginLeft: 4 },
  sectionCard:   { backgroundColor: Colors.white, borderRadius: 18, overflow: 'hidden', shadowColor: '#000', shadowOpacity: 0.04, shadowRadius: 8, elevation: 1 },

  // ── Rows ──
  navRow:        { flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 16, paddingVertical: 13, borderBottomWidth: 1, borderBottomColor: Colors.lightGray },
  navRowLast:    { borderBottomWidth: 0 },
  navIcon:       { width: 40, height: 40, borderRadius: 20, justifyContent: 'center', alignItems: 'center' },
  navText:       { flex: 1 },
  navLabel:      { fontFamily: Fonts.semibold, fontSize: 14, color: Colors.black },
  navSub:        { fontFamily: Fonts.regular, fontSize: 12, color: Colors.gray, marginTop: 2 },
  navBadge:      { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 10, marginRight: 4 },
  navBadgeText:  { fontFamily: Fonts.bold, fontSize: 11, color: Colors.white },

  // ── Déconnexion ──
  logoutBtn:     { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10, marginHorizontal: 16, marginTop: 8, marginBottom: 14, backgroundColor: '#FFF0F0', borderRadius: 16, paddingVertical: 16, borderWidth: 1.5, borderColor: Colors.danger + '30' },
  logoutText:    { fontFamily: Fonts.bold, fontSize: 15, color: Colors.danger },
  version:       { fontFamily: Fonts.regular, fontSize: 11, color: Colors.mediumGray, textAlign: 'center' },
});
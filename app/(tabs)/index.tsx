import React, { useEffect, useRef, useState, useCallback } from 'react';
import {
  View, Text, StyleSheet, ScrollView, Image,
  TouchableOpacity, FlatList, Animated,
  Dimensions, Pressable, RefreshControl,
} from 'react-native';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Icon }            from '@/components/ui/Icon';
import { ProductCard }     from '@/components/ui/ProductCard';
import { NotificationBell } from '@/components/ui/NotificationBell';
import { useAuth }     from '@/store/AuthContext';
import { useCart }     from '@/store/CartContext';
import { useWishlist } from '@/store/WishlistContext';
import { useToast }    from '@/components/ui/Toast';
import { hapticLight, hapticSuccess } from '@/utils/actions';
import { Colors } from '@/constants/Colors';
import { Fonts, FontSizes } from '@/constants/Typography';
import { IMAGES } from '@/constants/Images';
import {
  PRODUCTS, getNew, getTrending, getFeatured, getSale,
} from '@/constants/Products';

const { width: W } = Dimensions.get('window');

const STORIES = [
  { id: '1', user: 'Shoppe',     img: IMAGES.story1,      live: true,  viewers: '2.4K' },
  { id: '2', user: 'Mode',       img: IMAGES.story2,      live: false, viewers: null   },
  { id: '3', user: 'Tendances',  img: IMAGES.story3,      live: false, viewers: null   },
  { id: '4', user: 'Style',      img: IMAGES.story4,      live: false, viewers: null   },
  { id: '5', user: 'Beauté',     img: IMAGES.story5,      live: false, viewers: null   },
  { id: '6', user: 'Sport',      img: IMAGES.onboarding1, live: false, viewers: null   },
];

const RECENT_PRODUCTS = PRODUCTS.slice(0, 8);

const ORDERS_TABS = [
  { id: 'pay',     label: 'To Pay',    icon: 'cash-outline',  color: Colors.primary, count: 2, route: '/(tabs)/orders' },
  { id: 'receive', label: 'To Receive', icon: 'cube-outline',  color: Colors.success, count: 1, route: '/order-status'  },
  { id: 'review',  label: 'To Review', icon: 'star-outline',  color: '#FFB800',      count: 3, route: '/write-review'  },
] as const;

const ANNOUNCEMENTS = [
  { id: '1', label: '🎉 Offre spéciale', text: 'Flash Sale — jusqu\'à -50% sur des centaines d\'articles !', route: '/flash-sale',   color: Colors.primary },
  { id: '2', label: '🆕 Nouveautés',     text: 'Découvrez les dernières tendances de la saison !',          route: '/shop-clothing', color: '#8B5CF6'       },
  { id: '3', label: '🎁 Récompenses',    text: '1850 points — Plus que 150 pour le niveau Platinum !',       route: '/rewards',       color: '#FF9500'       },
];

// ✅ Composant séparé pour éviter useRef dans .map()
function OrderChip({ item }: { item: typeof ORDERS_TABS[number] }) {
  const scaleAnim = useRef(new Animated.Value(1)).current;

  const handlePress = () => {
    Animated.sequence([
      Animated.timing(scaleAnim, { toValue: 0.92, duration: 80, useNativeDriver: true }),
      Animated.timing(scaleAnim, { toValue: 1,    duration: 100, useNativeDriver: true }),
    ]).start(() => {
      hapticLight();
      router.push(item.route as any);
    });
  };

  return (
    <Animated.View style={[styles.orderChip, { transform: [{ scale: scaleAnim }] }]}>
      <TouchableOpacity style={styles.orderChipInner} onPress={handlePress}>
        <Icon family="ion" name={item.icon as any} size={18} color={item.color} />
        <Text style={[styles.orderText, { color: item.color }]}>{item.label}</Text>
        {item.count > 0 && (
          <View style={[styles.orderBadge, { backgroundColor: item.color }]}>
            <Text style={styles.orderBadgeText}>{item.count}</Text>
          </View>
        )}
      </TouchableOpacity>
    </Animated.View>
  );
}

// ✅ Story item séparé
function StoryItem({ story, index }: { story: typeof STORIES[0]; index: number }) {
  const scaleAnim = useRef(new Animated.Value(0.8)).current;
  const fadeAnim  = useRef(new Animated.Value(0)).current;
  const pressAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.spring(scaleAnim, { toValue: 1, tension: 60, friction: 8, delay: index * 60, useNativeDriver: true }),
      Animated.timing(fadeAnim,  { toValue: 1, duration: 300, delay: index * 60, useNativeDriver: true }),
    ]).start();
  }, []);

  return (
    <Animated.View style={{ opacity: fadeAnim, transform: [{ scale: scaleAnim }] }}>
      <Pressable
        onPress={() => { hapticLight(); router.push('/story'); }}
        onPressIn={() => Animated.spring(pressAnim, { toValue: 0.92, useNativeDriver: true }).start()}
        onPressOut={() => Animated.spring(pressAnim, { toValue: 1, useNativeDriver: true }).start()}
      >
        <Animated.View style={[styles.storyWrap, { transform: [{ scale: pressAnim }] }]}>
          <Image source={{ uri: story.img }} style={styles.storyImg} />
          <LinearGradient colors={['transparent', 'rgba(0,0,0,0.65)']} style={styles.storyGrad} />
          {story.live && (
            <View style={styles.liveBadge}>
              <View style={styles.liveDot} />
              <Text style={styles.liveText}>Live</Text>
            </View>
          )}
          <Text style={styles.storyUser}>{story.user}</Text>
          {story.viewers && (
            <View style={styles.viewersRow}>
              <Icon family="ion" name="eye-outline" size={9} color={Colors.white} />
              <Text style={styles.viewersText}>{story.viewers}</Text>
            </View>
          )}
        </Animated.View>
      </Pressable>
    </Animated.View>
  );
}

// ✅ AnimatedProductCard séparé
function AnimatedProductCard({ item, index, width = 160 }: { item: any; index: number; width?: number }) {
  const slideAnim = useRef(new Animated.Value(40)).current;
  const fadeAnim  = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim,  { toValue: 1, duration: 400, delay: index * 70, useNativeDriver: true }),
      Animated.spring(slideAnim, { toValue: 0, tension: 60, friction: 8, delay: index * 70, useNativeDriver: true }),
    ]).start();
  }, []);

  return (
    <Animated.View style={{ opacity: fadeAnim, transform: [{ translateX: slideAnim }] }}>
      <ProductCard item={item} width={width} />
    </Animated.View>
  );
}

function SectionHeader({ title, onSeeAll, count }: { title: string; onSeeAll?: () => void; count?: number }) {
  return (
    <View style={styles.sectionRow}>
      <View style={styles.sectionLeft}>
        <Text style={styles.sectionTitle}>{title}</Text>
        {count !== undefined && count > 0 && (
          <View style={styles.sectionCount}>
            <Text style={styles.sectionCountText}>{count}</Text>
          </View>
        )}
      </View>
      {onSeeAll && (
        <TouchableOpacity style={styles.seeAllBtn} onPress={() => { hapticLight(); onSeeAll(); }}>
          <Text style={styles.seeAllText}>See All</Text>
          <Icon family="ion" name="chevron-forward" size={13} color={Colors.primary} />
        </TouchableOpacity>
      )}
    </View>
  );
}

export default function HomeScreen() {
  const { user }      = useAuth();
  const { itemCount } = useCart();
  const { count: wishCount } = useWishlist();
  const toast = useToast();

  const [refreshing,  setRefreshing]  = useState(false);
  const [announcIdx,  setAnnouncIdx]  = useState(0);

  const headerAnim = useRef(new Animated.Value(-60)).current;
  const heroAnim   = useRef(new Animated.Value(30)).current;
  const heroFade   = useRef(new Animated.Value(0)).current;
  const scrollY    = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.stagger(80, [
      Animated.spring(headerAnim, { toValue: 0, tension: 60, friction: 8, useNativeDriver: true }),
      Animated.parallel([
        Animated.spring(heroAnim, { toValue: 0, tension: 60, friction: 8, useNativeDriver: true }),
        Animated.timing(heroFade, { toValue: 1, duration: 400, useNativeDriver: true }),
      ]),
    ]).start();
  }, []);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    hapticLight();
    toast.info('Actualisation...', 'Chargement des derniers articles');
    setTimeout(() => { setRefreshing(false); toast.success('Mis à jour !'); }, 1500);
  }, []);

  const headerBg = scrollY.interpolate({ inputRange: [0, 80], outputRange: ['rgba(255,255,255,0)', 'rgba(255,255,255,1)'], extrapolate: 'clamp' });

  const featured    = getFeatured().slice(0, 10);
  const trending    = getTrending().slice(0, 10);
  const newArrivals = getNew().slice(0, 10);
  const onSale      = getSale().slice(0, 10);

  return (
    <View style={styles.container}>
      {/* Header fixe */}
      <Animated.View style={[styles.stickyHeader, { backgroundColor: headerBg }]}>
        <SafeAreaView edges={['top']}>
          <Animated.View style={[styles.header, { transform: [{ translateY: headerAnim }] }]}>
            <View style={styles.headerLeft}>
              {/* Avatar → éditer profil */}
              <Pressable
                onPress={() => { hapticLight(); router.push('/settings-profile'); }}
                style={({ pressed }) => [styles.avatarWrap, pressed && { opacity: 0.8 }]}
              >
                <Image source={{ uri: user?.avatar ?? IMAGES.avatar }} style={styles.avatar} />
                <View style={styles.avatarEdit}>
                  <Icon family="feather" name="edit-2" size={8} color={Colors.white} />
                </View>
              </Pressable>
              {/* My Activity → commandes */}
              <TouchableOpacity
                style={styles.activityBtn}
                onPress={() => { hapticLight(); router.push('/(tabs)/orders'); }}
              >
                <Icon family="mci" name="shopping-outline" size={13} color={Colors.white} />
                <Text style={styles.activityText}>My Activity</Text>
              </TouchableOpacity>
            </View>
            <View style={styles.headerRight}>
              {/* Chat */}
              <TouchableOpacity style={styles.iconBtn} onPress={() => { hapticLight(); router.push('/chat'); }}>
                <Icon family="ion" name="chatbubble-outline" size={22} color={Colors.black} />
              </TouchableOpacity>
              {/* Notifications */}
              <NotificationBell
                count={3}
                onPress={() => { hapticLight(); toast.info('Notifications', '3 nouvelles notifications'); }}
              />
              {/* Settings */}
              <TouchableOpacity style={styles.iconBtn} onPress={() => { hapticLight(); router.push('/settings'); }}>
                <Icon family="ion" name="settings-outline" size={22} color={Colors.black} />
              </TouchableOpacity>
            </View>
          </Animated.View>
        </SafeAreaView>
      </Animated.View>

      <Animated.ScrollView
        onScroll={Animated.event([{ nativeEvent: { contentOffset: { y: scrollY } } }], { useNativeDriver: false })}
        scrollEventThrottle={16}
        showsVerticalScrollIndicator={false}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={Colors.primary} />}
        contentContainerStyle={{ paddingTop: 110 }}
      >
        {/* Salutation */}
        <Animated.View style={[styles.greetingWrap, { opacity: heroFade, transform: [{ translateY: heroAnim }] }]}>
          <Text style={styles.hello}>Hello, {user?.firstName ?? 'Utilisateur'}! 👋</Text>
          <Text style={styles.helloSub}>Que cherches-tu aujourd'hui ?</Text>
        </Animated.View>

        {/* Barre recherche */}
        <TouchableOpacity style={styles.searchBar} onPress={() => { hapticLight(); router.push('/search'); }} activeOpacity={0.85}>
          <View style={styles.searchLeft}>
            <Icon family="ion" name="search-outline" size={18} color={Colors.gray} />
            <Text style={styles.searchPlaceholder}>Rechercher des produits...</Text>
          </View>
          <TouchableOpacity style={styles.cameraBtn} onPress={() => { hapticLight(); router.push('/search'); }}>
            <Icon family="ion" name="camera-outline" size={18} color={Colors.primary} />
          </TouchableOpacity>
        </TouchableOpacity>

        {/* Announcements carousel */}
        <View style={styles.announcArea}>
          <ScrollView
            horizontal pagingEnabled showsHorizontalScrollIndicator={false}
            onMomentumScrollEnd={(e) => setAnnouncIdx(Math.round(e.nativeEvent.contentOffset.x / (W - 40)))}
          >
            {ANNOUNCEMENTS.map((a) => (
              <TouchableOpacity
                key={a.id}
                style={[styles.announcCard, { width: W - 40 }]}
                onPress={() => { hapticLight(); router.push(a.route as any); }}
                activeOpacity={0.88}
              >
                <LinearGradient colors={[a.color, a.color + 'CC']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={styles.announcGrad}>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.announcLabel}>{a.label}</Text>
                    <Text style={styles.announcText} numberOfLines={2}>{a.text}</Text>
                  </View>
                  <View style={styles.announcArrow}>
                    <Icon family="ion" name="arrow-forward" size={18} color={Colors.white} />
                  </View>
                </LinearGradient>
              </TouchableOpacity>
            ))}
          </ScrollView>
          <View style={styles.announcDots}>
            {ANNOUNCEMENTS.map((_, i) => (
              <View key={i} style={[styles.dot, i === announcIdx && styles.dotOn]} />
            ))}
          </View>
        </View>

        {/* Recently Viewed */}
        <SectionHeader
          title="Recently viewed"
          count={RECENT_PRODUCTS.length}
          onSeeAll={() => router.push('/recently-viewed')}
        />
        <FlatList
          horizontal data={RECENT_PRODUCTS} keyExtractor={(p) => p.id}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.hList}
          renderItem={({ item }) => (
            <Pressable
              onPress={() => { hapticLight(); router.push({ pathname: '/product', params: { id: item.id } }); }}
              style={({ pressed }) => [styles.recentWrap, pressed && { opacity: 0.75 }]}
            >
              <View style={styles.recentImgWrap}>
                <Image source={{ uri: item.images[0] }} style={styles.recentImg} />
              </View>
              <Text style={styles.recentName} numberOfLines={1}>{item.name}</Text>
              <Text style={styles.recentPrice}>${item.price}</Text>
            </Pressable>
          )}
        />

        {/* My Orders — ✅ Composant séparé, pas de hook dans map */}
        <SectionHeader title="My Orders" onSeeAll={() => router.push('/(tabs)/orders')} />
        <View style={styles.ordersRow}>
          {ORDERS_TABS.map((o) => <OrderChip key={o.id} item={o} />)}
        </View>

        {/* Stories — ✅ Composant séparé */}
        <SectionHeader title="Stories" />
        <FlatList
          horizontal data={STORIES} keyExtractor={(s) => s.id}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.hList}
          renderItem={({ item, index }) => <StoryItem story={item} index={index} />}
        />

        {/* New Items */}
        <SectionHeader
          title="New Items"
          count={newArrivals.length}
          onSeeAll={() => router.push({ pathname: '/shop-clothing', params: { category: 'New' } })}
        />
        <FlatList
          horizontal data={newArrivals} keyExtractor={(p) => p.id}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.hList}
          renderItem={({ item, index }) => <AnimatedProductCard item={item} index={index} />}
        />

        {/* Flash Sale Banner */}
        <TouchableOpacity style={styles.flashBanner} onPress={() => { hapticSuccess(); router.push('/flash-sale'); }} activeOpacity={0.88}>
          <LinearGradient colors={[Colors.danger, '#CC1A50']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={styles.flashGrad}>
            <View style={{ flex: 1 }}>
              <Text style={styles.flashTitle}>⚡ Flash Sale</Text>
              <Text style={styles.flashSub}>{onSale.length} articles en promotion</Text>
            </View>
            <View style={styles.flashTimer}>
              {['05', '23', '41'].map((v, i) => (
                <React.Fragment key={i}>
                  <View style={styles.timerBox}><Text style={styles.timerNum}>{v}</Text></View>
                  {i < 2 && <Text style={styles.timerColon}>:</Text>}
                </React.Fragment>
              ))}
            </View>
            <Icon family="ion" name="arrow-forward" size={20} color={Colors.white} />
          </LinearGradient>
        </TouchableOpacity>

        {/* Most Popular */}
        <SectionHeader
          title="Most Popular"
          onSeeAll={() => router.push({ pathname: '/shop-clothing', params: { category: 'Trending' } })}
        />
        <FlatList
          horizontal data={trending} keyExtractor={(p) => p.id}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.hList}
          renderItem={({ item, index }) => <AnimatedProductCard item={item} index={index} />}
        />

        {/* Live Banner */}
        <TouchableOpacity style={styles.liveBannerFull} onPress={() => { hapticLight(); router.push('/live'); }} activeOpacity={0.88}>
          <View style={styles.liveBannerLeft}>
            <View style={styles.liveDotLarge}><View style={styles.liveDotInner} /></View>
            <View>
              <Text style={styles.liveBannerTitle}>● LIVE EN COURS</Text>
              <Text style={styles.liveBannerSub}>Shoppe Live • 2.4K spectateurs</Text>
            </View>
          </View>
          <TouchableOpacity style={styles.watchBtn} onPress={() => router.push('/live')}>
            <Text style={styles.watchBtnText}>Regarder</Text>
            <Icon family="ion" name="play" size={14} color={Colors.danger} />
          </TouchableOpacity>
        </TouchableOpacity>

        {/* On Sale */}
        <SectionHeader title="🔥 On Sale" onSeeAll={() => router.push('/flash-sale')} />
        <FlatList
          horizontal data={onSale} keyExtractor={(p) => p.id}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.hList}
          renderItem={({ item, index }) => <AnimatedProductCard item={item} index={index} />}
        />

        {/* Featured */}
        <SectionHeader title="✨ Featured" onSeeAll={() => router.push('/shop-clothing')} />
        <FlatList
          horizontal data={featured} keyExtractor={(p) => p.id}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.hList}
          renderItem={({ item, index }) => <AnimatedProductCard item={item} index={index} />}
        />

        {/* Grille explore */}
        <SectionHeader
          title="🛍️ Explorer tout"
          count={PRODUCTS.length}
          onSeeAll={() => router.push('/shop-clothing')}
        />
        <View style={styles.exploreGrid}>
          {PRODUCTS.slice(0, 16).map((item, index) => (
            <AnimatedProductCard key={item.id} item={item} index={index} />
          ))}
        </View>

        {/* Load more */}
        <TouchableOpacity style={styles.loadMoreBtn} onPress={() => { hapticLight(); router.push('/shop-clothing'); }}>
          <Icon family="mci" name="shopping-outline" size={18} color={Colors.primary} />
          <Text style={styles.loadMoreText}>Voir tous les {PRODUCTS.length} articles</Text>
          <Icon family="ion" name="chevron-forward" size={16} color={Colors.primary} />
        </TouchableOpacity>

        <View style={{ height: 40 }} />
      </Animated.ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container:         { flex: 1, backgroundColor: Colors.white },
  stickyHeader:      { position: 'absolute', top: 0, left: 0, right: 0, zIndex: 100, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 8, elevation: 4 },
  header:            { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, paddingVertical: 10 },
  headerLeft:        { flexDirection: 'row', alignItems: 'center', gap: 10 },
  avatarWrap:        { position: 'relative' },
  avatar:            { width: 46, height: 46, borderRadius: 23, borderWidth: 2.5, borderColor: Colors.primary },
  avatarEdit:        { position: 'absolute', bottom: 0, right: 0, width: 16, height: 16, borderRadius: 8, backgroundColor: Colors.primary, justifyContent: 'center', alignItems: 'center', borderWidth: 1.5, borderColor: Colors.white },
  activityBtn:       { flexDirection: 'row', alignItems: 'center', gap: 5, backgroundColor: Colors.primary, paddingHorizontal: 14, paddingVertical: 7, borderRadius: 20, shadowColor: Colors.primary, shadowOpacity: 0.3, shadowOffset: { width: 0, height: 3 }, shadowRadius: 6, elevation: 3 },
  activityText:      { fontFamily: Fonts.bold, fontSize: 12, color: Colors.white },
  headerRight:       { flexDirection: 'row', gap: 6 },
  iconBtn:           { width: 40, height: 40, borderRadius: 20, backgroundColor: Colors.lightGray, justifyContent: 'center', alignItems: 'center' },
  greetingWrap:      { paddingHorizontal: 20, marginBottom: 14 },
  hello:             { fontFamily: Fonts.bold, fontSize: 28, color: Colors.black, letterSpacing: -0.5 },
  helloSub:          { fontFamily: Fonts.regular, fontSize: 14, color: Colors.gray, marginTop: 3 },
  searchBar:         { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginHorizontal: 20, backgroundColor: Colors.lightGray, borderRadius: 18, paddingHorizontal: 16, height: 52, marginBottom: 18 },
  searchLeft:        { flexDirection: 'row', alignItems: 'center', gap: 10, flex: 1 },
  searchPlaceholder: { fontFamily: Fonts.regular, fontSize: 14, color: Colors.mediumGray },
  cameraBtn:         { width: 36, height: 36, borderRadius: 18, backgroundColor: Colors.primaryLight, justifyContent: 'center', alignItems: 'center' },
  announcArea:       { marginHorizontal: 20, marginBottom: 20 },
  announcCard:       { borderRadius: 18, overflow: 'hidden', marginRight: 10, shadowColor: Colors.primary, shadowOpacity: 0.2, shadowOffset: { width: 0, height: 4 }, shadowRadius: 10, elevation: 4 },
  announcGrad:       { flexDirection: 'row', alignItems: 'center', padding: 18 },
  announcLabel:      { fontFamily: Fonts.bold, fontSize: 12, color: 'rgba(255,255,255,0.85)', marginBottom: 4 },
  announcText:       { fontFamily: Fonts.regular, fontSize: 14, color: Colors.white, lineHeight: 20 },
  announcArrow:      { width: 40, height: 40, borderRadius: 20, backgroundColor: 'rgba(255,255,255,0.2)', justifyContent: 'center', alignItems: 'center' },
  announcDots:       { flexDirection: 'row', justifyContent: 'center', gap: 5, marginTop: 10 },
  dot:               { width: 6, height: 6, borderRadius: 3, backgroundColor: Colors.lightGray },
  dotOn:             { width: 18, backgroundColor: Colors.primary },
  sectionRow:        { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, marginBottom: 12 },
  sectionLeft:       { flexDirection: 'row', alignItems: 'center', gap: 8 },
  sectionTitle:      { fontFamily: Fonts.bold, fontSize: FontSizes.md, color: Colors.black },
  sectionCount:      { backgroundColor: Colors.primaryLight, paddingHorizontal: 8, paddingVertical: 2, borderRadius: 10 },
  sectionCountText:  { fontFamily: Fonts.bold, fontSize: 11, color: Colors.primary },
  seeAllBtn:         { flexDirection: 'row', alignItems: 'center', gap: 2 },
  seeAllText:        { fontFamily: Fonts.medium, fontSize: 13, color: Colors.primary },
  hList:             { paddingLeft: 20, paddingRight: 8, gap: 12, paddingBottom: 20 },
  recentWrap:        { alignItems: 'center', gap: 5, width: 72 },
  recentImgWrap:     { width: 64, height: 64, borderRadius: 32, borderWidth: 2.5, borderColor: Colors.primaryLight, overflow: 'hidden' },
  recentImg:         { width: '100%', height: '100%', resizeMode: 'cover' },
  recentName:        { fontFamily: Fonts.medium, fontSize: 10, color: Colors.black, textAlign: 'center' },
  recentPrice:       { fontFamily: Fonts.bold, fontSize: 11, color: Colors.primary },
  ordersRow:         { flexDirection: 'row', gap: 10, paddingHorizontal: 20, marginBottom: 20 },
  orderChip:         { flex: 1 },
  orderChipInner:    { flex: 1, paddingVertical: 14, borderRadius: 16, backgroundColor: Colors.lightGray, alignItems: 'center', gap: 5, borderWidth: 1.5, borderColor: Colors.border, position: 'relative' },
  orderText:         { fontFamily: Fonts.bold, fontSize: 11, textAlign: 'center' },
  orderBadge:        { position: 'absolute', top: 6, right: 6, width: 18, height: 18, borderRadius: 9, justifyContent: 'center', alignItems: 'center' },
  orderBadgeText:    { fontFamily: Fonts.bold, fontSize: 9, color: Colors.white },
  storyWrap:         { width: 100, height: 135, borderRadius: 18, overflow: 'hidden', position: 'relative' },
  storyImg:          { width: '100%', height: '100%', resizeMode: 'cover' },
  storyGrad:         { ...StyleSheet.absoluteFillObject } as any,
  liveBadge:         { position: 'absolute', top: 8, left: 8, flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: Colors.danger, paddingHorizontal: 7, paddingVertical: 3, borderRadius: 10 },
  liveDot:           { width: 5, height: 5, borderRadius: 2.5, backgroundColor: Colors.white },
  liveText:          { fontFamily: Fonts.bold, fontSize: 9, color: Colors.white },
  storyUser:         { position: 'absolute', bottom: 8, left: 8, fontFamily: Fonts.semibold, fontSize: 11, color: Colors.white },
  viewersRow:        { position: 'absolute', bottom: 24, left: 8, flexDirection: 'row', alignItems: 'center', gap: 3 },
  viewersText:       { fontFamily: Fonts.regular, fontSize: 9, color: Colors.white },
  flashBanner:       { marginHorizontal: 20, borderRadius: 20, overflow: 'hidden', marginBottom: 16, shadowColor: Colors.danger, shadowOpacity: 0.3, shadowOffset: { width: 0, height: 6 }, shadowRadius: 12, elevation: 6 },
  flashGrad:         { flexDirection: 'row', alignItems: 'center', padding: 18, gap: 14 },
  flashTitle:        { fontFamily: Fonts.bold, fontSize: 18, color: Colors.white },
  flashSub:          { fontFamily: Fonts.regular, fontSize: 12, color: 'rgba(255,255,255,0.8)', marginTop: 2 },
  flashTimer:        { flexDirection: 'row', alignItems: 'center', gap: 4 },
  timerBox:          { backgroundColor: 'rgba(0,0,0,0.25)', borderRadius: 8, paddingHorizontal: 8, paddingVertical: 5 },
  timerNum:          { fontFamily: Fonts.bold, fontSize: 16, color: Colors.white },
  timerColon:        { fontFamily: Fonts.bold, fontSize: 18, color: Colors.white },
  liveBannerFull:    { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginHorizontal: 20, backgroundColor: '#FFF0F0', borderRadius: 18, paddingHorizontal: 16, paddingVertical: 14, marginBottom: 16, borderWidth: 1.5, borderColor: Colors.danger + '40' },
  liveBannerLeft:    { flexDirection: 'row', alignItems: 'center', gap: 12 },
  liveDotLarge:      { width: 14, height: 14, borderRadius: 7, backgroundColor: Colors.danger + '30', justifyContent: 'center', alignItems: 'center' },
  liveDotInner:      { width: 7, height: 7, borderRadius: 3.5, backgroundColor: Colors.danger },
  liveBannerTitle:   { fontFamily: Fonts.bold, fontSize: 13, color: Colors.danger },
  liveBannerSub:     { fontFamily: Fonts.regular, fontSize: 11, color: Colors.gray, marginTop: 2 },
  watchBtn:          { flexDirection: 'row', alignItems: 'center', gap: 5, backgroundColor: Colors.white, paddingHorizontal: 14, paddingVertical: 8, borderRadius: 16, borderWidth: 1.5, borderColor: Colors.danger },
  watchBtnText:      { fontFamily: Fonts.bold, fontSize: 12, color: Colors.danger },
  exploreGrid:       { flexDirection: 'row', flexWrap: 'wrap', paddingHorizontal: 20, gap: 12 },
  loadMoreBtn:       { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, marginHorizontal: 20, marginTop: 16, paddingVertical: 16, borderRadius: 20, borderWidth: 2, borderColor: Colors.primaryLight, backgroundColor: Colors.primaryLight },
  loadMoreText:      { fontFamily: Fonts.bold, fontSize: 15, color: Colors.primary },
});
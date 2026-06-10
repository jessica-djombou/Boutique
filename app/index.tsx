import { Colors } from '@/constants/Colors';
import { IMAGES } from '@/constants/Images';
import { Fonts, FontSizes } from '@/constants/Typography';
import { useAuth } from '@/store/AuthContext';
import { Ionicons } from '@expo/vector-icons';
import { Redirect } from 'expo-router';
import React from 'react';
import {
  FlatList,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const ORDERS = [
  { id: 'pay',     label: 'To Pay',     color: Colors.primary },
  { id: 'receive', label: 'To Recieve', color: Colors.success },
  { id: 'review',  label: 'To Review',  color: Colors.warning },
];

const STORIES = [
  { id: '1', img: IMAGES.story1, live: true },
  { id: '2', img: IMAGES.story2, live: false },
  { id: '3', img: IMAGES.story3, live: false },
];

const RECENT = [IMAGES.recent1, IMAGES.recent2, IMAGES.recent3, IMAGES.recent4];

const NEW_ITEMS = [
  { id: '1', img: IMAGES.product1, price: '$17.00', name: 'Sunglasses' },
  { id: '2', img: IMAGES.product2, price: '$32.00', name: 'Sneakers' },
  { id: '3', img: IMAGES.product3, price: '$21.00', name: 'Cosmetics' },
];

export default function ProfileScreen() {
  const { user, logout } = useAuth();

  if (!user) {
    return <Redirect href="/(auth)" />;
  }

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView showsVerticalScrollIndicator={false}>

        {/* ─── Header ─── */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <Image
              source={{ uri: user?.avatar ?? IMAGES.avatar }}
              style={styles.avatar}
            />
            <TouchableOpacity style={styles.activityBtn}>
              <Text style={styles.activityText}>My Activity</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.headerRight}>
            <TouchableOpacity style={styles.iconBtn}>
              <Ionicons name="chatbubble-outline" size={22} color={Colors.black} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.iconBtn}>
              <Ionicons name="notifications-outline" size={22} color={Colors.black} />
              <View style={styles.badge} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.iconBtn} onPress={logout}>
              <Ionicons name="settings-outline" size={22} color={Colors.black} />
            </TouchableOpacity>
          </View>
        </View>

        {/* ─── Greeting ─── */}
        <View style={styles.greeting}>
          <Text style={styles.hello}>Hello, {user?.firstName}!</Text>
        </View>

        {/* ─── Announcement ─── */}
        <View style={styles.announcement}>
          <View style={styles.annLeft}>
            <Text style={styles.annLabel}>Announcement</Text>
            <Text style={styles.annText} numberOfLines={2}>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit.
            </Text>
          </View>
          <TouchableOpacity style={styles.annBtn}>
            <Ionicons name="arrow-forward" size={16} color={Colors.white} />
          </TouchableOpacity>
        </View>

        {/* ─── Recently Viewed ─── */}
        <SectionHeader title="Recently viewed" />
        <FlatList
          horizontal
          data={RECENT}
          keyExtractor={(_, i) => String(i)}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.hList}
          renderItem={({ item }) => (
            <Image source={{ uri: item }} style={styles.recentImg} />
          )}
        />

        {/* ─── My Orders ─── */}
        <SectionHeader title="My Orders" />
        <View style={styles.ordersRow}>
          {ORDERS.map((o) => (
            <TouchableOpacity key={o.id} style={styles.orderChip}>
              <Text style={[styles.orderText, { color: o.color }]}>{o.label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* ─── Stories ─── */}
        <SectionHeader title="Stories" />
        <FlatList
          horizontal
          data={STORIES}
          keyExtractor={(s) => s.id}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.hList}
          renderItem={({ item }) => (
            <View style={styles.storyWrap}>
              <Image source={{ uri: item.img }} style={styles.storyImg} />
              {item.live && (
                <View style={styles.liveBadge}>
                  <Text style={styles.liveText}>Live</Text>
                </View>
              )}
            </View>
          )}
        />

        {/* ─── New Items ─── */}
        <SectionHeader title="New Items" action="See All" />
        <FlatList
          horizontal
          data={NEW_ITEMS}
          keyExtractor={(p) => p.id}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.hList}
          renderItem={({ item }) => (
            <TouchableOpacity style={styles.productCard}>
              <Image source={{ uri: item.img }} style={styles.productImg} />
              <Text style={styles.productName} numberOfLines={1}>{item.name}</Text>
              <Text style={styles.productPrice}>{item.price}</Text>
            </TouchableOpacity>
          )}
        />

        {/* ─── Most Popular ─── */}
        <SectionHeader title="Most Popular" action="See All" />
        <FlatList
          horizontal
          data={[...NEW_ITEMS].reverse()}
          keyExtractor={(p) => `pop-${p.id}`}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={[styles.hList, { paddingBottom: 32 }]}
          renderItem={({ item }) => (
            <TouchableOpacity style={styles.productCard}>
              <Image source={{ uri: item.img }} style={styles.productImg} />
              <Text style={styles.productName} numberOfLines={1}>{item.name}</Text>
              <Text style={styles.productPrice}>{item.price}</Text>
            </TouchableOpacity>
          )}
        />

      </ScrollView>
    </SafeAreaView>
  );
}

function SectionHeader({ title, action }: { title: string; action?: string }) {
  return (
    <View style={styles.sectionRow}>
      <Text style={styles.sectionTitle}>{title}</Text>
      {action && (
        <TouchableOpacity>
          <Text style={styles.sectionAction}>{action}</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  safe:          { flex: 1, backgroundColor: Colors.white },
  header:        { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, paddingTop: 12, paddingBottom: 8 },
  headerLeft:    { flexDirection: 'row', alignItems: 'center', gap: 10 },
  avatar:        { width: 44, height: 44, borderRadius: 22 },
  activityBtn:   { backgroundColor: Colors.primary, paddingHorizontal: 14, paddingVertical: 6, borderRadius: 16 },
  activityText:  { fontFamily: Fonts.semibold, fontSize: 13, color: Colors.white },
  headerRight:   { flexDirection: 'row', gap: 6 },
  iconBtn:       { width: 36, height: 36, borderRadius: 18, justifyContent: 'center', alignItems: 'center' },
  badge:         { position: 'absolute', top: 6, right: 6, width: 8, height: 8, borderRadius: 4, backgroundColor: Colors.primary, borderWidth: 1.5, borderColor: Colors.white },
  greeting:      { paddingHorizontal: 20, marginBottom: 16 },
  hello:         { fontFamily: Fonts.bold, fontSize: FontSizes.xxl, color: Colors.black },
  announcement:  { marginHorizontal: 20, backgroundColor: Colors.primary, borderRadius: 16, padding: 16, flexDirection: 'row', alignItems: 'center', marginBottom: 20 },
  annLeft:       { flex: 1 },
  annLabel:      { fontFamily: Fonts.semibold, fontSize: 13, color: 'rgba(255,255,255,0.8)' },
  annText:       { fontFamily: Fonts.regular, fontSize: 13, color: Colors.white, marginTop: 4 },
  annBtn:        { width: 36, height: 36, borderRadius: 18, backgroundColor: 'rgba(255,255,255,0.2)', justifyContent: 'center', alignItems: 'center' },
  sectionRow:    { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, marginBottom: 12 },
  sectionTitle:  { fontFamily: Fonts.bold, fontSize: FontSizes.md, color: Colors.black },
  sectionAction: { fontFamily: Fonts.medium, fontSize: 13, color: Colors.primary },
  hList:         { paddingLeft: 20, paddingRight: 8, paddingBottom: 20, gap: 12 },
  recentImg:     { width: 52, height: 52, borderRadius: 26, borderWidth: 2, borderColor: Colors.border },
  ordersRow:     { flexDirection: 'row', gap: 10, paddingHorizontal: 20, marginBottom: 20 },
  orderChip:     { flex: 1, paddingVertical: 12, borderRadius: 12, backgroundColor: Colors.lightGray, alignItems: 'center' },
  orderText:     { fontFamily: Fonts.semibold, fontSize: 13 },
  storyWrap:     { width: 100, height: 130, borderRadius: 16, overflow: 'hidden' },
  storyImg:      { width: '100%', height: '100%', resizeMode: 'cover' },
  liveBadge:     { position: 'absolute', top: 8, left: 8, backgroundColor: Colors.danger, paddingHorizontal: 8, paddingVertical: 3, borderRadius: 8 },
  liveText:      { fontFamily: Fonts.bold, fontSize: 10, color: Colors.white },
  productCard:   { width: 120 },
  productImg:    { width: 120, height: 140, borderRadius: 14, marginBottom: 8 },
  productName:   { fontFamily: Fonts.medium, fontSize: 12, color: Colors.charcoal },
  productPrice:  { fontFamily: Fonts.bold, fontSize: 14, color: Colors.black, marginTop: 2 },
});
import React, { useState } from 'react';
import {
  View, Text, StyleSheet, FlatList, Image,
  TouchableOpacity, SectionList,
} from 'react-native';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Icon } from '@/components/ui/Icon';
import { Colors } from '@/constants/Colors';
import { Fonts, FontSizes } from '@/constants/Typography';
import { IMAGES } from '@/constants/Images';

const SECTIONS = [
  {
    title: 'Today',
    data: [
      { id: '1', img: IMAGES.product1, name: 'Sunglasses Pro',   price: '$17.00', time: '14:32' },
      { id: '2', img: IMAGES.clothing, name: 'Floral Dress',      price: '$32.00', time: '11:15' },
    ],
  },
  {
    title: 'Yesterday',
    data: [
      { id: '3', img: IMAGES.bags,    name: 'City Leather Bag',  price: '$55.00', time: '18:47' },
      { id: '4', img: IMAGES.shoes,   name: 'Runner Sneakers',   price: '$89.00', time: '16:20' },
      { id: '5', img: IMAGES.watches, name: 'Classic Watch',     price: '$199.00', time: '09:55' },
    ],
  },
  {
    title: 'This Week',
    data: [
      { id: '6', img: IMAGES.hoodies,  name: 'Oversized Hoodie', price: '$45.00', time: 'Mon' },
      { id: '7', img: IMAGES.product3, name: 'Perfume Set',       price: '$21.00', time: 'Sun' },
    ],
  },
];

const DATE_FILTERS = ['All', 'Today', 'Yesterday', 'This Week', 'This Month'];

export default function RecentlyViewedScreen() {
  const [dateFilter, setDateFilter] = useState('All');

  const filtered = dateFilter === 'All'
    ? SECTIONS
    : SECTIONS.filter(s => s.title === dateFilter);

  return (
    <SafeAreaView style={styles.safe}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Icon name="arrow-back" size={22} color={Colors.black} />
        </TouchableOpacity>
        <Text style={styles.title}>Recently Viewed</Text>
        <TouchableOpacity>
          <Text style={styles.clearText}>Clear All</Text>
        </TouchableOpacity>
      </View>

      {/* Date Filter — Écran 43 */}
      <FlatList
        horizontal
        data={DATE_FILTERS}
        keyExtractor={(d) => d}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.filters}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[styles.filterChip, dateFilter === item && styles.filterOn]}
            onPress={() => setDateFilter(item)}
          >
            {item !== 'All' && (
              <Icon
                family="ion"
                name="calendar-outline"
                size={13}
                color={dateFilter === item ? Colors.white : Colors.gray}
              />
            )}
            <Text style={[styles.filterText, dateFilter === item && styles.filterTextOn]}>
              {item}
            </Text>
          </TouchableOpacity>
        )}
      />

      {/* Sections — Écran 44 (date choisie) */}
      <SectionList
        sections={filtered}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.list}
        renderSectionHeader={({ section }) => (
          <View style={styles.sectionHeader}>
            <Icon family="ion" name="time-outline" size={15} color={Colors.gray} />
            <Text style={styles.sectionTitle}>{section.title}</Text>
          </View>
        )}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.row}
            onPress={() => router.push('/product')}
            activeOpacity={0.8}
          >
            <Image source={{ uri: item.img }} style={styles.img} />
            <View style={styles.rowInfo}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.price}>{item.price}</Text>
              <View style={styles.tags}>
                <View style={styles.tag}>
                  <Icon family="ion" name="eye-outline" size={11} color={Colors.gray} />
                  <Text style={styles.tagText}>Viewed at {item.time}</Text>
                </View>
              </View>
            </View>
            <View style={styles.rowActions}>
              <TouchableOpacity style={styles.actionBtn}>
                <Icon family="ion" name="heart-outline" size={20} color={Colors.gray} />
              </TouchableOpacity>
              <TouchableOpacity style={styles.actionBtnPrimary}>
                <Icon family="mci" name="cart-plus" size={18} color={Colors.white} />
              </TouchableOpacity>
            </View>
          </TouchableOpacity>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe:         { flex: 1, backgroundColor: Colors.white },
  header:       { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingVertical: 12 },
  backBtn:      { width: 40, height: 40, borderRadius: 20, backgroundColor: Colors.lightGray, justifyContent: 'center', alignItems: 'center' },
  title:        { fontFamily: Fonts.bold, fontSize: FontSizes.lg, color: Colors.black },
  clearText:    { fontFamily: Fonts.medium, fontSize: 14, color: Colors.danger },
  filters:      { paddingHorizontal: 20, gap: 8, paddingBottom: 16 },
  filterChip:   { flexDirection: 'row', alignItems: 'center', gap: 5, paddingHorizontal: 14, paddingVertical: 9, borderRadius: 20, backgroundColor: Colors.lightGray, borderWidth: 1.5, borderColor: 'transparent' },
  filterOn:     { backgroundColor: Colors.primary, borderColor: Colors.primary },
  filterText:   { fontFamily: Fonts.medium, fontSize: 13, color: Colors.black },
  filterTextOn: { color: Colors.white },
  list:         { paddingHorizontal: 20, paddingBottom: 40 },
  sectionHeader: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 20, marginBottom: 12 },
  sectionTitle: { fontFamily: Fonts.semibold, fontSize: 14, color: Colors.gray },
  row:          { flexDirection: 'row', alignItems: 'center', gap: 14, marginBottom: 14, padding: 12, backgroundColor: Colors.lightGray, borderRadius: 18 },
  img:          { width: 72, height: 72, borderRadius: 14, resizeMode: 'cover' },
  rowInfo:      { flex: 1 },
  name:         { fontFamily: Fonts.semibold, fontSize: 14, color: Colors.black },
  price:        { fontFamily: Fonts.bold, fontSize: 15, color: Colors.primary, marginTop: 3 },
  tags:         { flexDirection: 'row', marginTop: 6 },
  tag:          { flexDirection: 'row', alignItems: 'center', gap: 4 },
  tagText:      { fontFamily: Fonts.regular, fontSize: 11, color: Colors.gray },
  rowActions:   { gap: 8 },
  actionBtn:    { width: 36, height: 36, borderRadius: 18, backgroundColor: Colors.white, justifyContent: 'center', alignItems: 'center' },
  actionBtnPrimary: { width: 36, height: 36, borderRadius: 18, backgroundColor: Colors.primary, justifyContent: 'center', alignItems: 'center' },
});
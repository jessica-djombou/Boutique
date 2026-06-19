import { Icon } from '@/components/ui/Icon';
import { Colors } from '@/constants/Colors';
import { Fonts, FontSizes } from '@/constants/Typography';
import { router } from 'expo-router';
import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const CATEGORIES = ['Women', 'Men', 'Kids'];
const TABLES: Record<string, { headers: string[]; rows: string[][] }> = {
  Women: {
    headers: ['Size', 'EU', 'Bust (cm)', 'Waist (cm)', 'Hips (cm)'],
    rows: [
      ['XS', '32', '79-81', '61-63', '87-89'],
      ['S',  '34', '83-85', '65-67', '91-93'],
      ['M',  '36', '87-89', '69-71', '95-97'],
      ['L',  '38', '91-93', '73-75', '99-101'],
      ['XL', '40', '95-97', '77-79', '103-105'],
      ['XXL','42', '99-103','81-85', '107-111'],
    ],
  },
  Men: {
    headers: ['Size', 'EU', 'Chest (cm)', 'Waist (cm)', 'Shoulder (cm)'],
    rows: [
      ['S',  '44', '86-90',  '76-80',  '42-43'],
      ['M',  '46', '91-95',  '81-85',  '43-44'],
      ['L',  '48', '96-100', '86-90',  '45-46'],
      ['XL', '50', '101-105','91-95',  '47-48'],
      ['XXL','52', '106-110','96-100', '49-50'],
    ],
  },
  Kids: {
    headers: ['Age', 'Height (cm)', 'Chest (cm)', 'Waist (cm)'],
    rows: [
      ['2-3Y', '92-98',   '53-55', '50-52'],
      ['4-5Y', '104-110', '57-59', '52-54'],
      ['6-7Y', '116-122', '61-63', '54-56'],
      ['8-9Y', '128-134', '65-67', '57-59'],
    ],
  },
};

export default function SizeGuideScreen() {
  const [cat, setCat] = useState('Women');
  const table = TABLES[cat];

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Icon name="arrow-back" size={22} color={Colors.black} />
        </TouchableOpacity>
        <Text style={styles.title}>Size Guide</Text>
        <TouchableOpacity>
          <Icon family="mci" name="ruler" size={22} color={Colors.primary} />
        </TouchableOpacity>
      </View>

      {/* Category tabs */}
      <View style={styles.tabs}>
        {CATEGORIES.map((c) => (
          <TouchableOpacity
            key={c}
            style={[styles.tab, cat === c && styles.tabOn]}
            onPress={() => setCat(c)}
          >
            <Text style={[styles.tabText, cat === c && styles.tabTextOn]}>{c}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <ScrollView showsVerticalScrollIndicator={false} horizontal={false}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <View style={styles.table}>
            {/* Header */}
            <View style={[styles.tableRow, styles.tableHeader]}>
              {table.headers.map((h) => (
                <View key={h} style={styles.tableCell}>
                  <Text style={styles.headerText}>{h}</Text>
                </View>
              ))}
            </View>
            {/* Rows */}
            {table.rows.map((row, i) => (
              <View key={i} style={[styles.tableRow, i % 2 === 0 && styles.tableRowEven]}>
                {row.map((cell, j) => (
                  <View key={j} style={styles.tableCell}>
                    <Text style={[styles.cellText, j === 0 && styles.cellTextBold]}>{cell}</Text>
                  </View>
                ))}
              </View>
            ))}
          </View>
        </ScrollView>

        <View style={styles.tips}>
          <Text style={styles.tipsTitle}>📏 How to measure</Text>
          {[
            { icon: 'human',      family: 'mci', tip: 'Bust: Measure around the fullest part of your chest' },
            { icon: 'human-edit', family: 'mci', tip: 'Waist: Measure around your natural waistline' },
            { icon: 'human-handsup', family: 'mci', tip: 'Hips: Measure around the fullest part of your hips' },
          ].map((t, i) => (
            <View key={i} style={styles.tipRow}>
              <Icon family={t.family as any} name={t.icon} size={20} color={Colors.primary} />
              <Text style={styles.tipText}>{t.tip}</Text>
            </View>
          ))}
        </View>
        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe:         { flex: 1, backgroundColor: Colors.white },
  header:       { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingVertical: 12 },
  backBtn:      { width: 40, height: 40, borderRadius: 20, backgroundColor: Colors.lightGray, justifyContent: 'center', alignItems: 'center' },
  title:        { fontFamily: Fonts.bold, fontSize: FontSizes.lg, color: Colors.black },
  tabs:         { flexDirection: 'row', marginHorizontal: 20, backgroundColor: Colors.lightGray, borderRadius: 14, padding: 4, marginBottom: 16 },
  tab:          { flex: 1, paddingVertical: 10, alignItems: 'center', borderRadius: 12 },
  tabOn:        { backgroundColor: Colors.white },
  tabText:      { fontFamily: Fonts.medium, fontSize: 14, color: Colors.gray },
  tabTextOn:    { color: Colors.black, fontFamily: Fonts.bold },
  table:        { margin: 20, borderRadius: 16, overflow: 'hidden', borderWidth: 1, borderColor: Colors.border },
  tableRow:     { flexDirection: 'row' },
  tableHeader:  { backgroundColor: Colors.primary },
  tableRowEven: { backgroundColor: Colors.lightGray },
  tableCell:    { width: 110, paddingVertical: 12, paddingHorizontal: 14, justifyContent: 'center', borderRightWidth: 1, borderRightColor: Colors.border },
  headerText:   { fontFamily: Fonts.bold, fontSize: 13, color: Colors.white },
  cellText:     { fontFamily: Fonts.regular, fontSize: 13, color: Colors.charcoal },
  cellTextBold: { fontFamily: Fonts.bold, color: Colors.black },
  tips:         { marginHorizontal: 20, backgroundColor: Colors.lightGray, borderRadius: 18, padding: 18, gap: 14 },
  tipsTitle:    { fontFamily: Fonts.bold, fontSize: FontSizes.md, color: Colors.black, marginBottom: 4 },
  tipRow:       { flexDirection: 'row', alignItems: 'center', gap: 12 },
  tipText:      { flex: 1, fontFamily: Fonts.regular, fontSize: 14, color: Colors.charcoal, lineHeight: 20 },
});
import { Icon } from '@/components/ui/Icon';
import { Colors } from '@/constants/Colors';
import { Fonts, FontSizes } from '@/constants/Typography';
import { router, useLocalSearchParams } from 'expo-router';
import React, { useState } from 'react';
import { FlatList, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const DATA = {
  country: [
    { id: '1', flag: '🇨🇲', label: 'Cameroon',        value: 'CM' },
    { id: '2', flag: '🇫🇷', label: 'France',           value: 'FR' },
    { id: '3', flag: '🇬🇧', label: 'United Kingdom',   value: 'GB' },
    { id: '4', flag: '🇺🇸', label: 'United States',    value: 'US' },
    { id: '5', flag: '🇸🇳', label: 'Senegal',          value: 'SN' },
    { id: '6', flag: '🇨🇮', label: "Côte d'Ivoire",    value: 'CI' },
    { id: '7', flag: '🇳🇬', label: 'Nigeria',          value: 'NG' },
    { id: '8', flag: '🇬🇭', label: 'Ghana',            value: 'GH' },
    { id: '9', flag: '🇩🇪', label: 'Germany',          value: 'DE' },
    { id: '10', flag: '🇨🇦', label: 'Canada',          value: 'CA' },
  ],
  language: [
    { id: '1', flag: '🇬🇧', label: 'English',  value: 'en' },
    { id: '2', flag: '🇫🇷', label: 'French',   value: 'fr' },
    { id: '3', flag: '🇪🇸', label: 'Spanish',  value: 'es' },
    { id: '4', flag: '🇩🇪', label: 'German',   value: 'de' },
    { id: '5', flag: '🇵🇹', label: 'Portuguese', value: 'pt' },
    { id: '6', flag: '🇸🇦', label: 'Arabic',   value: 'ar' },
    { id: '7', flag: '🇨🇳', label: 'Chinese',  value: 'zh' },
    { id: '8', flag: '🇯🇵', label: 'Japanese', value: 'ja' },
  ],
  currency: [
    { id: '1', flag: '💵', label: 'US Dollar (USD)',      value: 'USD', symbol: '$'   },
    { id: '2', flag: '💶', label: 'Euro (EUR)',            value: 'EUR', symbol: '€'   },
    { id: '3', flag: '💷', label: 'British Pound (GBP)',  value: 'GBP', symbol: '£'   },
    { id: '4', flag: '🏦', label: 'CFA Franc (XAF)',      value: 'XAF', symbol: 'FCFA'},
    { id: '5', flag: '💴', label: 'Japanese Yen (JPY)',   value: 'JPY', symbol: '¥'   },
    { id: '6', flag: '🇨🇦', label: 'Canadian Dollar (CAD)', value: 'CAD', symbol: 'C$' },
  ],
};

const TITLES = { country: 'Choose Country', language: 'Choose Language', currency: 'Choose Currency' };
const ICONS  = { country: 'earth-outline', language: 'language-outline', currency: 'cash-outline' };

export default function ChooseOptionsScreen() {
  const { type = 'country' } = useLocalSearchParams<{ type: string }>();
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState<string | null>(null);
  const key = type as keyof typeof DATA;
  const items = DATA[key] ?? DATA.country;
  const filtered = items.filter(i => i.label.toLowerCase().includes(search.toLowerCase()));

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Icon name="arrow-back" size={22} color={Colors.black} />
        </TouchableOpacity>
        <Text style={styles.title}>{TITLES[key] ?? 'Choose'}</Text>
        <View style={{ width: 40 }} />
      </View>
      {/* Search */}
      <View style={styles.searchRow}>
        <Icon family="ion" name="search-outline" size={18} color={Colors.gray} />
        <TextInput
          style={styles.searchInput}
          placeholder={`Search ${key}...`}
          placeholderTextColor={Colors.mediumGray}
          value={search}
          onChangeText={setSearch}
          autoFocus
        />
      </View>
      <FlatList
        data={filtered}
        keyExtractor={(i) => i.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[styles.row, selected === item.value && styles.rowSelected]}
            onPress={() => { setSelected(item.value); setTimeout(() => router.back(), 300); }}
          >
            <Text style={styles.flag}>{item.flag}</Text>
            <Text style={styles.label}>{item.label}</Text>
            {'symbol' in item && <Text style={styles.symbol}>{(item as any).symbol}</Text>}
            {selected === item.value
              ? <Icon family="ion" name="checkmark-circle" size={22} color={Colors.primary} />
              : <Icon family="ion" name="ellipse-outline" size={22} color={Colors.border} />
            }
          </TouchableOpacity>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe:        { flex: 1, backgroundColor: Colors.white },
  header:      { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingVertical: 12 },
  backBtn:     { width: 40, height: 40, borderRadius: 20, backgroundColor: Colors.lightGray, justifyContent: 'center', alignItems: 'center' },
  title:       { fontFamily: Fonts.bold, fontSize: FontSizes.lg, color: Colors.black },
  searchRow:   { flexDirection: 'row', alignItems: 'center', gap: 10, marginHorizontal: 20, backgroundColor: Colors.lightGray, borderRadius: 14, paddingHorizontal: 14, height: 48, marginBottom: 12 },
  searchInput: { flex: 1, fontFamily: Fonts.regular, fontSize: 15, color: Colors.black },
  list:        { paddingHorizontal: 20, paddingBottom: 40 },
  row:         { flexDirection: 'row', alignItems: 'center', gap: 14, paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: Colors.lightGray },
  rowSelected: { backgroundColor: Colors.primaryLight, marginHorizontal: -20, paddingHorizontal: 20, borderRadius: 14, borderBottomColor: 'transparent' },
  flag:        { fontSize: 26 },
  label:       { flex: 1, fontFamily: Fonts.medium, fontSize: 15, color: Colors.black },
  symbol:      { fontFamily: Fonts.bold, fontSize: 14, color: Colors.gray, marginRight: 6 },
});
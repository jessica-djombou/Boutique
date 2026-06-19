// app/edit-address.tsx
import { AppInput } from '@/components/ui/AppInput';
import { Icon } from '@/components/ui/Icon';
import { Colors } from '@/constants/Colors';
import { Fonts, FontSizes } from '@/constants/Typography';
import { router } from 'expo-router';
import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const TYPES = [
  { key: 'home',  icon: 'home-outline',      label: 'Home'  },
  { key: 'work',  icon: 'briefcase-outline',  label: 'Work'  },
  { key: 'other', icon: 'location-outline',   label: 'Other' },
];

export default function EditAddressScreen() {
  const [type,    setType]    = useState('home');
  const [street,  setStreet]  = useState('');
  const [city,    setCity]    = useState('');
  const [country, setCountry] = useState('Cameroon');
  const [zip,     setZip]     = useState('');

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Icon name="arrow-back" size={22} color={Colors.black} />
        </TouchableOpacity>
        <Text style={styles.title}>Edit Address</Text>
        <View style={{ width: 40 }} />
      </View>
      <ScrollView contentContainerStyle={styles.scroll}>
        {/* Type selector */}
        <Text style={styles.label}>Address Type</Text>
        <View style={styles.typeRow}>
          {TYPES.map((t) => (
            <TouchableOpacity
              key={t.key}
              style={[styles.typeBtn, type === t.key && styles.typeBtnOn]}
              onPress={() => setType(t.key)}
            >
              <Icon family="ion" name={t.icon as any} size={20}
                color={type === t.key ? Colors.white : Colors.gray} />
              <Text style={[styles.typeBtnText, type === t.key && { color: Colors.white }]}>
                {t.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
        <Text style={styles.label}>Street Address</Text>
        <AppInput placeholder="e.g. 123 Main Street" value={street} onChangeText={setStreet} />
        <Text style={styles.label}>City</Text>
        <AppInput placeholder="e.g. Douala" value={city} onChangeText={setCity} />
        <Text style={styles.label}>Country</Text>
        <TouchableOpacity
          style={styles.countryRow}
          onPress={() => router.push({ pathname: '/choose-options', params: { type: 'country' } })}
        >
          <Text style={styles.countryText}>{country}</Text>
          <Icon family="ion" name="chevron-forward" size={18} color={Colors.gray} />
        </TouchableOpacity>
        <Text style={styles.label}>ZIP / Postal Code</Text>
        <AppInput placeholder="e.g. 00237" value={zip} onChangeText={setZip} keyboardType="numeric" />
        <TouchableOpacity style={styles.saveBtn} onPress={() => router.back()}>
          <Icon family="ion" name="checkmark" size={20} color={Colors.white} />
          <Text style={styles.saveBtnText}>Save Address</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe:        { flex: 1, backgroundColor: Colors.white },
  header:      { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingVertical: 12 },
  backBtn:     { width: 40, height: 40, borderRadius: 20, backgroundColor: Colors.lightGray, justifyContent: 'center', alignItems: 'center' },
  title:       { fontFamily: Fonts.bold, fontSize: FontSizes.lg, color: Colors.black },
  scroll:      { paddingHorizontal: 20, paddingBottom: 40 },
  label:       { fontFamily: Fonts.semibold, fontSize: 14, color: Colors.black, marginBottom: 8, marginTop: 12 },
  typeRow:     { flexDirection: 'row', gap: 10, marginBottom: 4 },
  typeBtn:     { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 7, paddingVertical: 12, backgroundColor: Colors.lightGray, borderRadius: 14, borderWidth: 1.5, borderColor: 'transparent' },
  typeBtnOn:   { backgroundColor: Colors.primary, borderColor: Colors.primary },
  typeBtnText: { fontFamily: Fonts.semibold, fontSize: 13, color: Colors.gray },
  countryRow:  { flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.lightGray, borderRadius: 14, paddingHorizontal: 16, height: 52, marginBottom: 12 },
  countryText: { flex: 1, fontFamily: Fonts.regular, fontSize: 15, color: Colors.black },
  saveBtn:     { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10, backgroundColor: Colors.primary, height: 56, borderRadius: 28, marginTop: 20 },
  saveBtnText: { fontFamily: Fonts.bold, fontSize: 16, color: Colors.white },
});
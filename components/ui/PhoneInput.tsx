import { Colors } from '@/constants/Colors';
import { Fonts } from '@/constants/Typography';
import React, { useState } from 'react';
import {
    FlatList,
    Modal,
    SafeAreaView,
    StyleSheet,
    Text, TextInput, TouchableOpacity,
    View,
} from 'react-native';

const COUNTRIES = [
  { flag: '🇨🇲', code: '+237', name: 'Cameroun' },
  { flag: '🇫🇷', code: '+33',  name: 'France' },
  { flag: '🇬🇧', code: '+44',  name: 'Royaume-Uni' },
  { flag: '🇺🇸', code: '+1',   name: 'États-Unis' },
  { flag: '🇸🇳', code: '+221', name: 'Sénégal' },
  { flag: '🇨🇮', code: '+225', name: "Côte d'Ivoire" },
  { flag: '🇳🇬', code: '+234', name: 'Nigeria' },
];

interface Props {
  value: string;
  onChangeText: (t: string) => void;
  error?: string;
}

export function PhoneInput({ value, onChangeText, error }: Props) {
  const [country, setCountry] = useState(COUNTRIES[0]);
  const [modal, setModal] = useState(false);
  const [focused, setFocused] = useState(false);

  return (
    <View style={styles.wrapper}>
      <View style={[styles.row, focused && styles.focused, !!error && styles.errBorder]}>
        <TouchableOpacity style={styles.picker} onPress={() => setModal(true)}>
          <Text style={styles.flag}>{country.flag}</Text>
          <Text style={styles.code}>{country.code}</Text>
          <Text style={styles.arrow}>›</Text>
        </TouchableOpacity>
        <View style={styles.divider} />
        <TextInput
          style={styles.input}
          placeholder="6XX XXX XXX"
          placeholderTextColor={Colors.mediumGray}
          value={value}
          onChangeText={(t) => onChangeText(t.replace(/\D/g, '').slice(0, 9))}
          keyboardType="numeric"
          maxLength={9}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
        />
      </View>
      {!!error && <Text style={styles.err}>{error}</Text>}

      <Modal visible={modal} animationType="slide" transparent>
        <View style={styles.modalBg}>
          <SafeAreaView style={styles.modalCard}>
            <Text style={styles.modalTitle}>Choisir le pays</Text>
            <FlatList
              data={COUNTRIES}
              keyExtractor={(c) => c.code}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={styles.countryRow}
                  onPress={() => { setCountry(item); setModal(false); }}
                >
                  <Text style={styles.flag}>{item.flag}</Text>
                  <Text style={styles.countryName}>{item.name}</Text>
                  <Text style={styles.code}>{item.code}</Text>
                </TouchableOpacity>
              )}
            />
          </SafeAreaView>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper:     { marginBottom: 12 },
  row:         { flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.lightGray, borderRadius: 14, height: 52, borderWidth: 1.5, borderColor: 'transparent' },
  focused:     { borderColor: Colors.primary, backgroundColor: Colors.primaryLight },
  errBorder:   { borderColor: Colors.danger },
  picker:      { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12, gap: 4 },
  flag:        { fontSize: 20 },
  code:        { fontFamily: Fonts.medium, fontSize: 14, color: Colors.black },
  arrow:       { fontSize: 16, color: Colors.gray },
  divider:     { width: 1, height: 28, backgroundColor: Colors.border },
  input:       { flex: 1, paddingHorizontal: 12, fontFamily: Fonts.regular, fontSize: 15, color: Colors.black },
  err:         { color: Colors.danger, fontSize: 12, fontFamily: Fonts.regular, marginTop: 4, marginLeft: 4 },
  modalBg:     { flex: 1, backgroundColor: 'rgba(0,0,0,0.4)', justifyContent: 'flex-end' },
  modalCard:   { backgroundColor: Colors.white, borderTopLeftRadius: 24, borderTopRightRadius: 24, paddingHorizontal: 20, paddingTop: 16, maxHeight: '60%' },
  modalTitle:  { fontFamily: Fonts.bold, fontSize: 18, color: Colors.black, marginBottom: 16, textAlign: 'center' },
  countryRow:  { flexDirection: 'row', alignItems: 'center', paddingVertical: 14, gap: 12, borderBottomWidth: 1, borderBottomColor: Colors.border },
  countryName: { flex: 1, fontFamily: Fonts.regular, fontSize: 15, color: Colors.black },
});
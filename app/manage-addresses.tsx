// app/manage-addresses.tsx
import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Icon } from '@/components/ui/Icon';
import { Colors } from '@/constants/Colors';
import { Fonts, FontSizes } from '@/constants/Typography';

const INIT_ADDRESSES = [
  { id: '1', type: 'home',   label: 'Home',   address: '123 Main St, Douala', country: 'Cameroon', default: true  },
  { id: '2', type: 'work',   label: 'Work',   address: 'ENSPD Campus, Douala', country: 'Cameroon', default: false },
  { id: '3', type: 'other',  label: 'Parents', address: '45 Rue Nkol, Yaoundé', country: 'Cameroon', default: false },
];

const TYPE_ICONS: Record<string, string> = { home: 'home-outline', work: 'briefcase-outline', other: 'location-outline' };

export default function ManageAddressesScreen() {
  const [addresses, setAddresses] = useState(INIT_ADDRESSES);
  const setDefault = (id: string) => setAddresses(p => p.map(a => ({ ...a, default: a.id === id })));
  const remove = (id: string) => setAddresses(p => p.filter(a => a.id !== id));

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Icon name="arrow-back" size={22} color={Colors.black} />
        </TouchableOpacity>
        <Text style={styles.title}>Shipping Addresses</Text>
        <View style={{ width: 40 }} />
      </View>
      <FlatList
        data={addresses}
        keyExtractor={(a) => a.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <View style={[styles.addrCard, item.default && styles.addrCardDefault]}>
            <View style={styles.addrTop}>
              <View style={[styles.addrIcon, item.default && styles.addrIconDefault]}>
                <Icon family="ion" name={TYPE_ICONS[item.type] as any} size={20}
                  color={item.default ? Colors.white : Colors.primary} />
              </View>
              <View style={{ flex: 1 }}>
                <View style={styles.addrLabelRow}>
                  <Text style={styles.addrLabel}>{item.label}</Text>
                  {item.default && (
                    <View style={styles.defaultBadge}>
                      <Text style={styles.defaultText}>Default</Text>
                    </View>
                  )}
                </View>
                <Text style={styles.addrText}>{item.address}</Text>
                <Text style={styles.addrCountry}>{item.country}</Text>
              </View>
            </View>
            <View style={styles.addrActions}>
              {!item.default && (
                <TouchableOpacity style={styles.addrBtn} onPress={() => setDefault(item.id)}>
                  <Icon family="ion" name="radio-button-on" size={14} color={Colors.primary} />
                  <Text style={styles.addrBtnText}>Set Default</Text>
                </TouchableOpacity>
              )}
              <TouchableOpacity style={styles.addrBtn}
                onPress={() => router.push({ pathname: '/edit-address', params: { id: item.id } })}>
                <Icon family="feather" name="edit-2" size={14} color={Colors.primary} />
                <Text style={styles.addrBtnText}>Edit</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.addrBtn, styles.addrBtnDelete]} onPress={() => remove(item.id)}>
                <Icon family="ion" name="trash-outline" size={14} color={Colors.danger} />
                <Text style={[styles.addrBtnText, { color: Colors.danger }]}>Delete</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
        ListFooterComponent={
          <TouchableOpacity style={styles.addRow} onPress={() => router.push('/edit-address')}>
            <View style={styles.addIcon}><Icon family="ion" name="add" size={22} color={Colors.primary} /></View>
            <Text style={styles.addText}>Add New Address</Text>
            <Icon family="ion" name="chevron-forward" size={18} color={Colors.gray} />
          </TouchableOpacity>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe:             { flex: 1, backgroundColor: Colors.white },
  header:           { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingVertical: 12 },
  backBtn:          { width: 40, height: 40, borderRadius: 20, backgroundColor: Colors.lightGray, justifyContent: 'center', alignItems: 'center' },
  title:            { fontFamily: Fonts.bold, fontSize: FontSizes.lg, color: Colors.black },
  list:             { paddingHorizontal: 20, paddingBottom: 40, gap: 14 },
  addrCard:         { backgroundColor: Colors.lightGray, borderRadius: 18, padding: 16, borderWidth: 1.5, borderColor: 'transparent' },
  addrCardDefault:  { borderColor: Colors.primary, backgroundColor: Colors.primaryLight },
  addrTop:          { flexDirection: 'row', gap: 12, marginBottom: 12 },
  addrIcon:         { width: 44, height: 44, borderRadius: 22, backgroundColor: Colors.primaryLight, justifyContent: 'center', alignItems: 'center' },
  addrIconDefault:  { backgroundColor: Colors.primary },
  addrLabelRow:     { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 4 },
  addrLabel:        { fontFamily: Fonts.bold, fontSize: 15, color: Colors.black },
  defaultBadge:     { backgroundColor: Colors.primary, paddingHorizontal: 8, paddingVertical: 3, borderRadius: 8 },
  defaultText:      { fontFamily: Fonts.bold, fontSize: 10, color: Colors.white },
  addrText:         { fontFamily: Fonts.regular, fontSize: 13, color: Colors.charcoal },
  addrCountry:      { fontFamily: Fonts.regular, fontSize: 12, color: Colors.gray, marginTop: 2 },
  addrActions:      { flexDirection: 'row', gap: 8 },
  addrBtn:          { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 5, paddingVertical: 9, backgroundColor: Colors.white, borderRadius: 12 },
  addrBtnDelete:    { backgroundColor: '#FFF0F0' },
  addrBtnText:      { fontFamily: Fonts.semibold, fontSize: 12, color: Colors.primary },
  addRow:           { flexDirection: 'row', alignItems: 'center', gap: 14, borderRadius: 18, borderWidth: 1.5, borderStyle: 'dashed', borderColor: Colors.primary, padding: 16 },
  addIcon:          { width: 44, height: 44, borderRadius: 22, backgroundColor: Colors.primaryLight, justifyContent: 'center', alignItems: 'center' },
  addText:          { flex: 1, fontFamily: Fonts.semibold, fontSize: 15, color: Colors.primary },
});
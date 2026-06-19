import { Colors } from '@/constants/Colors';
import { Fonts, FontSizes } from '@/constants/Typography';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const SIZES  = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];
const COLORS = ['#FF2D78', '#3B5EF8', '#34C759', '#FFB800', '#1A1A1A', '#FFFFFF', '#8E8E93', '#FF9500'];
const BRANDS = ['Zara', 'H&M', 'Nike', 'Adidas', 'Gucci', 'Prada'];
const PRICES = ['$0 - $25', '$25 - $50', '$50 - $100', '$100 - $200', '$200+'];

export default function FilterScreen() {
  const [sizes,  setSizes]  = useState(new Set<string>());
  const [colors, setColors] = useState(new Set<string>());
  const [brands, setBrands] = useState(new Set<string>());
  const [price,  setPrice]  = useState<string | null>(null);

  const toggle = <T,>(set: Set<T>, val: T, setter: (s: Set<T>) => void) => {
    const n = new Set(set);
    n.has(val) ? n.delete(val) : n.add(val);
    setter(n);
  };

  const count = sizes.size + colors.size + brands.size + (price ? 1 : 0);

  return (
    <SafeAreaView style={styles.safe}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="close" size={24} color={Colors.black} />
        </TouchableOpacity>
        <Text style={styles.title}>Filter {count > 0 ? `(${count})` : ''}</Text>
        <TouchableOpacity onPress={() => { setSizes(new Set()); setColors(new Set()); setBrands(new Set()); setPrice(null); }}>
          <Text style={styles.reset}>Reset</Text>
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Sizes */}
        <View style={styles.section}>
          <Text style={styles.sLabel}>Size</Text>
          <View style={styles.row}>
            {SIZES.map((s) => (
              <TouchableOpacity
                key={s}
                style={[styles.sizeBox, sizes.has(s) && styles.boxOn]}
                onPress={() => toggle(sizes, s, setSizes)}
              >
                <Text style={[styles.sizeText, sizes.has(s) && styles.textOn]}>{s}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Colors */}
        <View style={styles.section}>
          <Text style={styles.sLabel}>Color</Text>
          <View style={styles.row}>
            {COLORS.map((c) => (
              <TouchableOpacity
                key={c}
                style={[
                  styles.colorDot,
                  { backgroundColor: c },
                  colors.has(c) && { borderWidth: 3, borderColor: Colors.primary },
                  c === '#FFFFFF' && { borderWidth: 1.5, borderColor: Colors.border },
                ]}
                onPress={() => toggle(colors, c, setColors)}
              >
                {colors.has(c) && (
                  <Ionicons name="checkmark" size={14} color={c === '#FFFFFF' ? Colors.black : Colors.white} />
                )}
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Price */}
        <View style={styles.section}>
          <Text style={styles.sLabel}>Price Range</Text>
          <View style={styles.row}>
            {PRICES.map((p) => (
              <TouchableOpacity
                key={p}
                style={[styles.priceChip, price === p && styles.boxOn]}
                onPress={() => setPrice(p === price ? null : p)}
              >
                <Text style={[styles.priceText, price === p && styles.textOn]}>{p}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Brands */}
        <View style={styles.section}>
          <Text style={styles.sLabel}>Brand</Text>
          {BRANDS.map((b) => (
            <TouchableOpacity
              key={b}
              style={styles.brandRow}
              onPress={() => toggle(brands, b, setBrands)}
            >
              <Text style={styles.brandText}>{b}</Text>
              <View style={[styles.check, brands.has(b) && styles.checkOn]}>
                {brands.has(b) && <Ionicons name="checkmark" size={13} color={Colors.white} />}
              </View>
            </TouchableOpacity>
          ))}
        </View>
        <View style={{ height: 120 }} />
      </ScrollView>

      {/* Apply */}
      <View style={styles.applyWrap}>
        <TouchableOpacity style={styles.applyBtn} onPress={() => router.back()}>
          <Text style={styles.applyText}>Apply {count > 0 ? `(${count} filters)` : 'Filters'}</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe:      { flex: 1, backgroundColor: Colors.white },
  header:    { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, paddingVertical: 16, borderBottomWidth: 1, borderBottomColor: Colors.border },
  title:     { fontFamily: Fonts.bold, fontSize: FontSizes.lg, color: Colors.black },
  reset:     { fontFamily: Fonts.medium, fontSize: 15, color: Colors.primary },
  section:   { paddingHorizontal: 20, paddingVertical: 20, borderBottomWidth: 1, borderBottomColor: Colors.lightGray },
  sLabel:    { fontFamily: Fonts.bold, fontSize: FontSizes.md, color: Colors.black, marginBottom: 16 },
  row:       { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  sizeBox:   { width: 52, height: 52, borderRadius: 14, borderWidth: 1.5, borderColor: Colors.border, justifyContent: 'center', alignItems: 'center' },
  boxOn:     { borderColor: Colors.primary, backgroundColor: Colors.primaryLight },
  sizeText:  { fontFamily: Fonts.semibold, fontSize: 14, color: Colors.black },
  textOn:    { color: Colors.primary },
  colorDot:  { width: 36, height: 36, borderRadius: 18, justifyContent: 'center', alignItems: 'center' },
  priceChip: { paddingHorizontal: 16, paddingVertical: 10, borderRadius: 20, borderWidth: 1.5, borderColor: Colors.border },
  priceText: { fontFamily: Fonts.medium, fontSize: 13, color: Colors.black },
  brandRow:  { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: Colors.lightGray },
  brandText: { fontFamily: Fonts.regular, fontSize: 15, color: Colors.black },
  check:     { width: 24, height: 24, borderRadius: 6, borderWidth: 1.5, borderColor: Colors.border, justifyContent: 'center', alignItems: 'center' },
  checkOn:   { backgroundColor: Colors.primary, borderColor: Colors.primary },
  applyWrap: { position: 'absolute', bottom: 0, left: 0, right: 0, padding: 20, backgroundColor: Colors.white, borderTopWidth: 1, borderTopColor: Colors.border },
  applyBtn:  { backgroundColor: Colors.primary, height: 56, borderRadius: 28, justifyContent: 'center', alignItems: 'center', shadowColor: Colors.primary, shadowOpacity: 0.3, shadowOffset: { width: 0, height: 8 }, shadowRadius: 16, elevation: 6 },
  applyText: { fontFamily: Fonts.bold, fontSize: 16, color: Colors.white },
});
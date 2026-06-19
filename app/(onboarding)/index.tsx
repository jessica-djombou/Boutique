import { Colors } from '@/constants/Colors';
import { IMAGES } from '@/constants/Images';
import { Fonts, FontSizes } from '@/constants/Typography';
import { router } from 'expo-router';
import React, { useRef } from 'react';
import {
    Dimensions,
    FlatList,
    Image,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width: W } = Dimensions.get('window');

const CARDS = [
  { id: '1', img: IMAGES.onboarding1, title: 'Hello', body: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed non consectetur turpis. Morbi eu eleifend lacus.' },
  { id: '2', img: IMAGES.onboarding2, title: 'Discover', body: 'Aenean suscipit elementum felis consequat semper. Vestibulum ante ipsum primis in faucibus orci.' },
  { id: '3', img: IMAGES.story1, title: 'Shop Easy', body: 'Nunc efficitur vehicula risus, id congue neque commodo et. Phasellus pretium nisl mauris.' },
];

export default function HelloCardScreen() {
  const listRef = useRef<FlatList>(null);
  const [index, setIndex] = React.useState(0);

  const handleNext = () => {
    if (index < CARDS.length - 1) {
      listRef.current?.scrollToIndex({ index: index + 1 });
    } else {
      router.replace('/(onboarding)/ready');
    }
  };

  return (
    <SafeAreaView style={styles.safe} edges={['bottom']}>
      <FlatList
        ref={listRef}
        data={CARDS}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={(e) => {
          setIndex(Math.round(e.nativeEvent.contentOffset.x / W));
        }}
        renderItem={({ item }) => (
          <View style={{ width: W }}>
            {/* Image top */}
            <View style={styles.imageWrap}>
              <Image source={{ uri: item.img }} style={styles.image} />
            </View>
            {/* Card bottom */}
            <View style={styles.card}>
              <Text style={styles.cardTitle}>{item.title}</Text>
              <Text style={styles.cardBody}>{item.body}</Text>
            </View>
          </View>
        )}
        keyExtractor={(c) => c.id}
      />

      {/* Dots + Next */}
      <View style={styles.footer}>
        <View style={styles.dots}>
          {CARDS.map((_, i) => (
            <View key={i} style={[styles.dot, i === index && styles.dotActive]} />
          ))}
        </View>
        <TouchableOpacity style={styles.nextBtn} onPress={handleNext}>
          <Text style={styles.nextText}>{index === CARDS.length - 1 ? 'Continuer' : 'Suivant'}</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe:      { flex: 1, backgroundColor: Colors.white },
  imageWrap: { width: W, height: W * 1.1, overflow: 'hidden' },
  image:     { width: '100%', height: '100%', resizeMode: 'cover' },
  card:      { padding: 28 },
  cardTitle: { fontFamily: Fonts.bold, fontSize: FontSizes.xxl, color: Colors.black },
  cardBody:  { fontFamily: Fonts.regular, fontSize: FontSizes.base, color: Colors.gray, marginTop: 12, lineHeight: 22 },
  footer:    { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 28, paddingVertical: 20, borderTopWidth: 1, borderTopColor: Colors.border },
  dots:      { flexDirection: 'row', gap: 6 },
  dot:       { width: 8, height: 8, borderRadius: 4, backgroundColor: Colors.mediumGray },
  dotActive: { width: 20, backgroundColor: Colors.primary },
  nextBtn:   { backgroundColor: Colors.primary, paddingHorizontal: 24, paddingVertical: 12, borderRadius: 20 },
  nextText:  { fontFamily: Fonts.semibold, fontSize: 14, color: Colors.white },
});
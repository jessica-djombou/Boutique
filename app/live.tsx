import React, { useState, useRef, useEffect } from 'react';
import {
  View, Text, StyleSheet, Image, TouchableOpacity,
  FlatList, TextInput, KeyboardAvoidingView, Platform,
  Dimensions, Animated,
} from 'react-native';
import { router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Icon }        from '@/components/ui/Icon';
import { useCart }     from '@/store/CartContext';
import { useToast }    from '@/components/ui/Toast';
import { shareApp, hapticLight, hapticSuccess } from '@/utils/actions';
import { Colors } from '@/constants/Colors';
import { Fonts } from '@/constants/Typography';
import { IMAGES } from '@/constants/Images';
import { PRODUCTS } from '@/constants/Products';

const { width: W } = Dimensions.get('window');

const INIT_COMMENTS = [
  { id: '1', user: 'Sarah',  text: 'Love this! 😍',               avatar: IMAGES.recent1 },
  { id: '2', user: 'Maria',  text: 'How much is the bag?',         avatar: IMAGES.recent2 },
  { id: '3', user: 'Ana',    text: '🔥🔥🔥',                     avatar: IMAGES.recent3 },
  { id: '4', user: 'Luna',   text: 'Available in blue?',           avatar: IMAGES.recent4 },
  { id: '5', user: 'Emma',   text: 'Just ordered! ❤️',            avatar: IMAGES.recent1 },
];

const LIVE_PRODUCT = PRODUCTS.find((p) => p.category === 'Bags') ?? PRODUCTS[0];

export default function LiveScreen() {
  const { addItem } = useCart();
  const toast = useToast();

  const [comment,  setComment]  = useState('');
  const [likes,    setLikes]    = useState(1247);
  const [comments, setComments] = useState(INIT_COMMENTS);
  const [followed, setFollowed] = useState(false);

  const listRef  = useRef<FlatList>(null);
  const heartAnim = useRef(new Animated.Value(1)).current;
  const livePulse = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(livePulse, { toValue: 1.2, duration: 600, useNativeDriver: true }),
        Animated.timing(livePulse, { toValue: 1,   duration: 600, useNativeDriver: true }),
      ])
    ).start();
  }, []);

  const handleLike = () => {
    setLikes((l) => l + 1);
    hapticSuccess();
    Animated.sequence([
      Animated.timing(heartAnim, { toValue: 1.5, duration: 100, useNativeDriver: true }),
      Animated.timing(heartAnim, { toValue: 1,   duration: 150, useNativeDriver: true }),
    ]).start();
  };

  const handleSend = () => {
    if (!comment.trim()) return;
    hapticLight();
    setComments((c) => [
      ...c,
      { id: Date.now().toString(), user: 'Vous', text: comment, avatar: IMAGES.avatar },
    ]);
    setComment('');
    setTimeout(() => listRef.current?.scrollToEnd({ animated: true }), 100);
  };

  const handleAddToCart = () => {
    hapticSuccess();
    addItem({
      productId: LIVE_PRODUCT.id,
      name:  LIVE_PRODUCT.name,
      img:   LIVE_PRODUCT.images[0],
      price: LIVE_PRODUCT.price,
      size:  LIVE_PRODUCT.sizes[0],
      color: LIVE_PRODUCT.colors[0],
      qty:   1,
    });
    toast.success('Ajouté au panier ! 🛒', LIVE_PRODUCT.name);
  };

  const handleShare = () => {
    hapticLight();
    shareApp();
  };

  const handleFollow = () => {
    hapticLight();
    setFollowed(!followed);
    toast.success(followed ? 'Abonnement annulé' : 'Abonné à Shoppe Live ! 🎉');
  };

  return (
    <View style={styles.container}>
      <Image source={{ uri: IMAGES.story2 }} style={styles.bg} />
      <LinearGradient colors={['rgba(0,0,0,0.55)', 'transparent', 'rgba(0,0,0,0.75)']} style={StyleSheet.absoluteFill} />

      {/* Top Bar */}
      <View style={styles.topBar}>
        <View style={styles.streamerRow}>
          <Image source={{ uri: IMAGES.avatar }} style={styles.streamerAvatar} />
          <View>
            <Text style={styles.streamerName}>Shoppe Live</Text>
            <Text style={styles.viewerCount}>👁 {likes.toLocaleString()} viewers</Text>
          </View>
          <TouchableOpacity
            style={[styles.followBtn, followed && styles.followBtnOn]}
            onPress={handleFollow}
          >
            <Text style={[styles.followText, followed && { color: Colors.white }]}>
              {followed ? '✓ Suivi' : 'Suivre'}
            </Text>
          </TouchableOpacity>
        </View>
        <View style={styles.topRight}>
          <Animated.View style={[styles.liveBadge, { transform: [{ scale: livePulse }] }]}>
            <View style={styles.liveDot} />
            <Text style={styles.liveText}>LIVE</Text>
          </Animated.View>
          <TouchableOpacity style={styles.closeBtn} onPress={() => router.back()}>
            <Icon name="close" size={22} color={Colors.white} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Comments */}
      <View style={styles.commentsArea}>
        <FlatList
          ref={listRef}
          data={comments}
          keyExtractor={(c) => c.id}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <View style={styles.commentRow}>
              <Image source={{ uri: item.avatar }} style={styles.commentAvatar} />
              <View style={styles.commentBubble}>
                <Text style={styles.commentUser}>{item.user} </Text>
                <Text style={styles.commentText}>{item.text}</Text>
              </View>
            </View>
          )}
        />
      </View>

      {/* Product Card */}
      <TouchableOpacity
        style={styles.productCard}
        onPress={() => router.push({ pathname: '/product', params: { id: LIVE_PRODUCT.id } })}
        activeOpacity={0.9}
      >
        <Image source={{ uri: LIVE_PRODUCT.images[0] }} style={styles.productImg} />
        <View style={styles.productInfo}>
          <Text style={styles.productName} numberOfLines={1}>{LIVE_PRODUCT.name}</Text>
          <Text style={styles.productPrice}>${LIVE_PRODUCT.price}</Text>
        </View>
        {/* ✅ Bouton "Buy" actif */}
        <TouchableOpacity style={styles.buyBtn} onPress={handleAddToCart}>
          <Text style={styles.buyText}>Acheter</Text>
        </TouchableOpacity>
      </TouchableOpacity>

      {/* Bottom Bar */}
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <View style={styles.bottomBar}>
          <View style={styles.inputWrap}>
            <TextInput
              style={styles.input}
              placeholder="Dis quelque chose..."
              placeholderTextColor="rgba(255,255,255,0.5)"
              value={comment}
              onChangeText={setComment}
              onSubmitEditing={handleSend}
              returnKeyType="send"
            />
          </View>

          {/* ✅ Bouton Like actif */}
          <Animated.View style={{ transform: [{ scale: heartAnim }] }}>
            <TouchableOpacity style={styles.actionBtn} onPress={handleLike}>
              <Icon family="ion" name="heart" size={26} color={Colors.danger} />
              <Text style={styles.actionCount}>{likes.toLocaleString()}</Text>
            </TouchableOpacity>
          </Animated.View>

          {/* ✅ Bouton Share actif */}
          <TouchableOpacity style={styles.actionBtn} onPress={handleShare}>
            <Icon family="ion" name="share-outline" size={24} color={Colors.white} />
          </TouchableOpacity>

          {/* ✅ Bouton Panier actif */}
          <TouchableOpacity style={styles.actionBtn} onPress={() => { hapticLight(); router.push('/(tabs)/cart'); }}>
            <Icon family="ion" name="bag-outline" size={24} color={Colors.white} />
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  container:      { flex: 1, backgroundColor: '#000' },
  bg:             { ...StyleSheet.absoluteFillObject as any, resizeMode: 'cover' },
  topBar:         { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', paddingHorizontal: 16, paddingTop: 56, paddingBottom: 8 },
  streamerRow:    { flexDirection: 'row', alignItems: 'center', gap: 10 },
  streamerAvatar: { width: 44, height: 44, borderRadius: 22, borderWidth: 2.5, borderColor: Colors.danger },
  streamerName:   { fontFamily: Fonts.bold, fontSize: 15, color: Colors.white },
  viewerCount:    { fontFamily: Fonts.regular, fontSize: 11, color: 'rgba(255,255,255,0.75)' },
  followBtn:      { backgroundColor: 'rgba(255,255,255,0.25)', paddingHorizontal: 14, paddingVertical: 6, borderRadius: 16, borderWidth: 1.5, borderColor: Colors.white },
  followBtnOn:    { backgroundColor: Colors.primary, borderColor: Colors.primary },
  followText:     { fontFamily: Fonts.bold, fontSize: 12, color: Colors.white },
  topRight:       { flexDirection: 'row', alignItems: 'center', gap: 8 },
  liveBadge:      { flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: Colors.danger, paddingHorizontal: 10, paddingVertical: 5, borderRadius: 12 },
  liveDot:        { width: 6, height: 6, borderRadius: 3, backgroundColor: Colors.white },
  liveText:       { fontFamily: Fonts.bold, fontSize: 12, color: Colors.white },
  closeBtn:       { width: 36, height: 36, borderRadius: 18, backgroundColor: 'rgba(0,0,0,0.4)', justifyContent: 'center', alignItems: 'center' },
  commentsArea:   { flex: 1, paddingHorizontal: 12, justifyContent: 'flex-end', paddingBottom: 8 },
  commentRow:     { flexDirection: 'row', alignItems: 'flex-end', marginBottom: 8, gap: 8 },
  commentAvatar:  { width: 28, height: 28, borderRadius: 14 },
  commentBubble:  { flexDirection: 'row', flexWrap: 'wrap', backgroundColor: 'rgba(0,0,0,0.5)', borderRadius: 14, paddingHorizontal: 12, paddingVertical: 6, maxWidth: W * 0.68 },
  commentUser:    { fontFamily: Fonts.bold, fontSize: 12, color: Colors.white },
  commentText:    { fontFamily: Fonts.regular, fontSize: 13, color: 'rgba(255,255,255,0.9)' },
  productCard:    { flexDirection: 'row', alignItems: 'center', marginHorizontal: 12, backgroundColor: 'rgba(255,255,255,0.97)', borderRadius: 18, padding: 10, marginBottom: 12, gap: 12 },
  productImg:     { width: 52, height: 52, borderRadius: 12, resizeMode: 'cover' },
  productInfo:    { flex: 1 },
  productName:    { fontFamily: Fonts.semibold, fontSize: 14, color: Colors.black },
  productPrice:   { fontFamily: Fonts.bold, fontSize: 14, color: Colors.primary, marginTop: 2 },
  buyBtn:         { backgroundColor: Colors.primary, paddingHorizontal: 16, paddingVertical: 8, borderRadius: 12 },
  buyText:        { fontFamily: Fonts.bold, fontSize: 13, color: Colors.white },
  bottomBar:      { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12, paddingBottom: 36, paddingTop: 8, gap: 8 },
  inputWrap:      { flex: 1, backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: 24, paddingHorizontal: 16, height: 42, justifyContent: 'center' },
  input:          { fontFamily: Fonts.regular, fontSize: 14, color: Colors.white },
  actionBtn:      { alignItems: 'center', width: 44 },
  actionCount:    { fontFamily: Fonts.bold, fontSize: 11, color: Colors.white, marginTop: 2 },
});
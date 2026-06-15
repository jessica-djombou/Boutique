import { Colors } from '@/constants/Colors';
import { IMAGES } from '@/constants/Images';
import { Fonts } from '@/constants/Typography';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React, { useEffect, useRef, useState } from 'react';
import {
    Animated,
    Dimensions,
    FlatList,
    Image,
    KeyboardAvoidingView, Platform,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';

const { width: W } = Dimensions.get('window');

const INIT_COMMENTS = [
  { id: '1', user: 'Sarah',   text: 'Love this! 😍',              avatar: IMAGES.recent1 },
  { id: '2', user: 'Maria',   text: 'How much is the bag?',       avatar: IMAGES.recent2 },
  { id: '3', user: 'Ana',     text: '🔥🔥🔥',                    avatar: IMAGES.recent3 },
  { id: '4', user: 'Luna',    text: 'Is it available in blue?',   avatar: IMAGES.recent4 },
  { id: '5', user: 'Emma',    text: 'Just ordered! ❤️',           avatar: IMAGES.recent1 },
];

export default function LiveScreen() {
  const [comment, setComment] = useState('');
  const [likes, setLikes] = useState(1247);
  const [comments, setComments] = useState(INIT_COMMENTS);
  const listRef = useRef<FlatList>(null);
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
    Animated.sequence([
      Animated.timing(heartAnim, { toValue: 1.4, duration: 100, useNativeDriver: true }),
      Animated.timing(heartAnim, { toValue: 1,   duration: 150, useNativeDriver: true }),
    ]).start();
  };

  const handleSend = () => {
    if (!comment.trim()) return;
    setComments((c) => [
      ...c,
      { id: String(Date.now()), user: 'You', text: comment, avatar: IMAGES.avatar },
    ]);
    setComment('');
    setTimeout(() => listRef.current?.scrollToEnd({ animated: true }), 100);
  };

  return (
    <View style={styles.container}>
      {/* Background video simulé */}
      <Image source={{ uri: IMAGES.story2 }} style={styles.bg} />
      <LinearGradient
        colors={['rgba(0,0,0,0.55)', 'transparent', 'rgba(0,0,0,0.75)']}
        style={StyleSheet.absoluteFill}
      />

      {/* ─── Top Bar ─── */}
      <View style={styles.topBar}>
        <View style={styles.streamerRow}>
          <Image source={{ uri: IMAGES.avatar }} style={styles.streamerAvatar} />
          <View>
            <Text style={styles.streamerName}>Shoppe Live</Text>
            <Text style={styles.viewerCount}>👁 2.4K viewers</Text>
          </View>
          <TouchableOpacity style={styles.followBtn}>
            <Text style={styles.followText}>Follow</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.topRight}>
          <Animated.View style={[styles.liveBadge, { transform: [{ scale: livePulse }] }]}>
            <View style={styles.liveDot} />
            <Text style={styles.liveText}>LIVE</Text>
          </Animated.View>
          <TouchableOpacity style={styles.closeBtn} onPress={() => router.back()}>
            <Ionicons name="close" size={22} color={Colors.white} />
          </TouchableOpacity>
        </View>
      </View>

      {/* ─── Comments ─── */}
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

      {/* ─── Product Card ─── */}
      <TouchableOpacity style={styles.productCard} onPress={() => router.push('/product')}>
        <Image source={{ uri: IMAGES.bags }} style={styles.productImg} />
        <View style={styles.productInfo}>
          <Text style={styles.productName}>Premium Handbag</Text>
          <Text style={styles.productPrice}>$89.00</Text>
        </View>
        <TouchableOpacity style={styles.buyBtn} onPress={() => router.push('/product')}>
          <Text style={styles.buyText}>Buy</Text>
        </TouchableOpacity>
      </TouchableOpacity>

      {/* ─── Bottom Bar ─── */}
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <View style={styles.bottomBar}>
          <View style={styles.inputWrap}>
            <TextInput
              style={styles.input}
              placeholder="Say something..."
              placeholderTextColor="rgba(255,255,255,0.5)"
              value={comment}
              onChangeText={setComment}
              onSubmitEditing={handleSend}
              returnKeyType="send"
            />
          </View>
          <Animated.View style={{ transform: [{ scale: heartAnim }] }}>
            <TouchableOpacity style={styles.actionBtn} onPress={handleLike}>
              <Ionicons name="heart" size={26} color={Colors.danger} />
              <Text style={styles.actionCount}>{likes}</Text>
            </TouchableOpacity>
          </Animated.View>
          <TouchableOpacity style={styles.actionBtn}>
            <Ionicons name="share-outline" size={24} color={Colors.white} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionBtn}>
            <Ionicons name="bag-outline" size={24} color={Colors.white} />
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
  followBtn:      { backgroundColor: Colors.primary, paddingHorizontal: 14, paddingVertical: 6, borderRadius: 16, marginLeft: 4 },
  followText:     { fontFamily: Fonts.bold, fontSize: 12, color: Colors.white },
  topRight:       { flexDirection: 'row', alignItems: 'center', gap: 8 },
  liveBadge:      { flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: Colors.danger, paddingHorizontal: 10, paddingVertical: 5, borderRadius: 12 },
  liveDot:        { width: 6, height: 6, borderRadius: 3, backgroundColor: Colors.white },
  liveText:       { fontFamily: Fonts.bold, fontSize: 12, color: Colors.white },
  closeBtn:       { width: 36, height: 36, borderRadius: 18, backgroundColor: 'rgba(0,0,0,0.4)', justifyContent: 'center', alignItems: 'center' },
  commentsArea:   { flex: 1, paddingHorizontal: 12, justifyContent: 'flex-end', paddingBottom: 8 },
  commentRow:     { flexDirection: 'row', alignItems: 'flex-end', marginBottom: 8, gap: 8 },
  commentAvatar:  { width: 28, height: 28, borderRadius: 14 },
  commentBubble:  { flexDirection: 'row', backgroundColor: 'rgba(0,0,0,0.5)', borderRadius: 14, paddingHorizontal: 12, paddingVertical: 6, maxWidth: W * 0.68, flexWrap: 'wrap' },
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
  actionBtn:      { alignItems: 'center', width: 40 },
  actionCount:    { fontFamily: Fonts.bold, fontSize: 11, color: Colors.white, marginTop: 2 },
});
import React, { useState, useRef, useEffect } from 'react';
import {
  View, Text, StyleSheet, TextInput, TouchableOpacity,
  FlatList, Image, KeyboardAvoidingView, Platform,
  Animated, ScrollView,
} from 'react-native';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Icon } from '@/components/ui/Icon';
import { Colors } from '@/constants/Colors';
import { Fonts, FontSizes } from '@/constants/Typography';
import { IMAGES } from '@/constants/Images';

type ChatState = 'questions' | 'connecting' | 'chatting' | 'rating';

type Msg = {
  id: string; role: 'user' | 'agent';
  type: 'text' | 'voucher' | 'options';
  text?: string;
  options?: string[];
  voucher?: { code: string; discount: string };
};

const QUESTION_GROUPS = [
  ['Where is my order?', 'Track my delivery', 'Change delivery address'],
  ['Payment issue',      'Request a refund',  'Payment declined'],
  ['Return an item',     'Wrong item received', 'Item damaged'],
];

const BOT_REPLIES: Record<string, Msg[]> = {
  'Where is my order?': [
    { id: 'b1', role: 'agent', type: 'text', text: 'Sure! Your order #SH48291 is currently out for delivery. Expected today between 2PM - 5PM 🚚' },
    { id: 'b2', role: 'agent', type: 'text', text: 'Is there anything else I can help you with?' },
  ],
  'Request a refund': [
    { id: 'b3', role: 'agent', type: 'text', text: 'I\'m sorry to hear that! I\'ll process your refund right away. Please allow 3-5 business days.' },
    { id: 'b4', role: 'agent', type: 'voucher', voucher: { code: 'SORRY15', discount: '15% off your next order' } },
  ],
  'default': [
    { id: 'bd', role: 'agent', type: 'text', text: 'I understand! Let me look into that for you right away.' },
    { id: 'bd2', role: 'agent', type: 'text', text: 'Could you provide your order number so I can better assist you?' },
  ],
};

export default function ChatScreen() {
  const [state,    setState]    = useState<ChatState>('questions');
  const [qGroup,   setQGroup]   = useState(0);
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input,    setInput]    = useState('');
  const [typing,   setTyping]   = useState(false);
  const [rating,   setRating]   = useState(0);
  const [rated,    setRated]    = useState(false);
  const listRef  = useRef<FlatList>(null);
  const dotAnim  = [useRef(new Animated.Value(0)).current, useRef(new Animated.Value(0)).current, useRef(new Animated.Value(0)).current];
  const connectAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (state === 'connecting') {
      Animated.loop(Animated.timing(connectAnim, { toValue: 1, duration: 1200, useNativeDriver: true })).start();
      setTimeout(() => {
        setState('chatting');
        addAgentMsg({ id: 'init', role: 'agent', type: 'text', text: 'Hello! 👋 I\'m Sara, your Shoppe support agent. How can I help you today?' });
      }, 2500);
    }
  }, [state]);

  useEffect(() => {
    if (typing) {
      const anims = dotAnim.map((d, i) =>
        Animated.loop(Animated.sequence([
          Animated.delay(i * 150),
          Animated.timing(d, { toValue: -6, duration: 300, useNativeDriver: true }),
          Animated.timing(d, { toValue: 0,  duration: 300, useNativeDriver: true }),
        ]))
      );
      anims.forEach(a => a.start());
      return () => anims.forEach(a => a.stop());
    }
  }, [typing]);

  const addAgentMsg = (msg: Msg) => {
    setMessages(p => [...p, msg]);
    setTimeout(() => listRef.current?.scrollToEnd({ animated: true }), 100);
  };

  const sendMessage = (text: string) => {
    const userMsg: Msg = { id: Date.now().toString(), role: 'user', type: 'text', text };
    setMessages(p => [...p, userMsg]);
    setInput('');
    setTyping(true);
    const replies = BOT_REPLIES[text] ?? BOT_REPLIES['default'];
    setTimeout(() => {
      setTyping(false);
      replies.forEach((r, i) => setTimeout(() => addAgentMsg({ ...r, id: `${r.id}-${Date.now()}` }), i * 800));
    }, 1500);
    setTimeout(() => listRef.current?.scrollToEnd({ animated: true }), 100);
  };

  const handleQuestion = (q: string) => {
    if (qGroup < QUESTION_GROUPS.length - 1) {
      setQGroup(g => g + 1);
    } else {
      setState('connecting');
      setTimeout(() => sendMessage(q), 3000);
    }
  };

  /* ── Rating (Écran 80) ── */
  if (state === 'rating') {
    return (
      <SafeAreaView style={styles.safe}>
        <View style={styles.ratingWrap}>
          <Icon family="mci" name="star-circle" size={64} color="#FFB800" />
          <Text style={styles.ratingTitle}>Rate Our Service</Text>
          <Text style={styles.ratingSub}>How was your experience with Sara today?</Text>
          <View style={styles.ratingStars}>
            {Array.from({ length: 5 }).map((_, i) => (
              <TouchableOpacity key={i} onPress={() => setRating(i + 1)}>
                <Icon family="fa5" name="star" size={40} color={rating > i ? '#FFB800' : Colors.lightGray} />
              </TouchableOpacity>
            ))}
          </View>
          {['Terrible','Poor','Average','Good','Excellent'].map((l, i) => (
            rating === i + 1 && <Text key={l} style={styles.ratingLabel}>{l}</Text>
          ))}
          {rated
            ? <View style={styles.ratedWrap}>
                <Icon family="ion" name="checkmark-circle" size={48} color={Colors.success} />
                <Text style={styles.ratedText}>Thank you for your feedback!</Text>
                <TouchableOpacity style={styles.closeBtn} onPress={() => router.back()}>
                  <Text style={styles.closeBtnText}>Close Chat</Text>
                </TouchableOpacity>
              </View>
            : <TouchableOpacity
                style={[styles.submitRatingBtn, !rating && { opacity: 0.5 }]}
                disabled={!rating}
                onPress={() => setRated(true)}
              >
                <Text style={styles.submitRatingText}>Submit Rating</Text>
              </TouchableOpacity>
          }
        </View>
      </SafeAreaView>
    );
  }

  /* ── Questions (Écrans 68-70) ── */
  if (state === 'questions') {
    return (
      <SafeAreaView style={styles.safe}>
        <LinearGradient colors={[Colors.primary, '#6B8EFF']} style={styles.chatHeader}>
          <TouchableOpacity style={styles.chatBackBtn} onPress={() => router.back()}>
            <Icon name="arrow-back" size={20} color={Colors.white} />
          </TouchableOpacity>
          <View style={styles.chatAgentInfo}>
            <Image source={{ uri: IMAGES.recent1 }} style={styles.agentAvatar} />
            <View>
              <Text style={styles.agentName}>Shoppe Support</Text>
              <View style={styles.onlineRow}>
                <View style={styles.onlineDot} />
                <Text style={styles.onlineText}>Online now</Text>
              </View>
            </View>
          </View>
          <TouchableOpacity>
            <Icon family="ion" name="ellipsis-vertical" size={20} color={Colors.white} />
          </TouchableOpacity>
        </LinearGradient>

        <View style={styles.questionsWrap}>
          <View style={styles.botBubble}>
            <Image source={{ uri: IMAGES.recent1 }} style={styles.botAvatar} />
            <View style={styles.bubbleContent}>
              <Text style={styles.bubbleText}>Hi! 👋 How can I help you today? Please select a topic:</Text>
            </View>
          </View>
          <View style={styles.qBtnGroup}>
            {QUESTION_GROUPS[qGroup].map((q) => (
              <TouchableOpacity key={q} style={styles.qBtn} onPress={() => handleQuestion(q)}>
                <Text style={styles.qBtnText}>{q}</Text>
                <Icon family="ion" name="chevron-forward" size={16} color={Colors.primary} />
              </TouchableOpacity>
            ))}
          </View>
          <Text style={styles.qPageHint}>
            {qGroup + 1} / {QUESTION_GROUPS.length} topics
          </Text>
          <TouchableOpacity style={styles.qTypePref} onPress={() => setState('connecting')}>
            <Icon family="feather" name="message-square" size={16} color={Colors.gray} />
            <Text style={styles.qTypeText}>Type your own message</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  /* ── Connecting (Écran 71) ── */
  if (state === 'connecting') {
    const spin = connectAnim.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '360deg'] });
    return (
      <SafeAreaView style={styles.safe}>
        <LinearGradient colors={[Colors.primary, '#6B8EFF']} style={styles.chatHeader}>
          <TouchableOpacity style={styles.chatBackBtn} onPress={() => router.back()}>
            <Icon name="arrow-back" size={20} color={Colors.white} />
          </TouchableOpacity>
          <Text style={styles.connectTitle}>Connecting...</Text>
          <View style={{ width: 36 }} />
        </LinearGradient>
        <View style={styles.connectWrap}>
          <Animated.View style={{ transform: [{ rotate: spin }] }}>
            <Icon family="mci" name="loading" size={64} color={Colors.primary} />
          </Animated.View>
          <Text style={styles.connectText}>Finding an available agent</Text>
          <Text style={styles.connectSub}>Average wait: &lt; 1 minute</Text>
          <View style={styles.agentPreview}>
            <Image source={{ uri: IMAGES.recent1 }} style={styles.agentPreviewImg} />
            <View>
              <Text style={styles.agentPreviewName}>Sara M.</Text>
              <Text style={styles.agentPreviewRole}>Customer Support Specialist</Text>
            </View>
          </View>
        </View>
      </SafeAreaView>
    );
  }

  /* ── Chat (Écrans 72-79) ── */
  return (
    <SafeAreaView style={styles.safe}>
      <LinearGradient colors={[Colors.primary, '#6B8EFF']} style={styles.chatHeader}>
        <TouchableOpacity style={styles.chatBackBtn} onPress={() => router.back()}>
          <Icon name="arrow-back" size={20} color={Colors.white} />
        </TouchableOpacity>
        <View style={styles.chatAgentInfo}>
          <Image source={{ uri: IMAGES.recent1 }} style={styles.agentAvatar} />
          <View>
            <Text style={styles.agentName}>Sara M.</Text>
            <Text style={styles.onlineText}>Customer Support</Text>
          </View>
        </View>
        <TouchableOpacity onPress={() => setState('rating')}>
          <Icon family="ion" name="star-outline" size={22} color={Colors.white} />
        </TouchableOpacity>
      </LinearGradient>

      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <FlatList
          ref={listRef}
          data={messages}
          keyExtractor={(m) => m.id}
          contentContainerStyle={styles.msgList}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => {
            const isUser = item.role === 'user';
            return (
              <View style={[styles.msgRow, isUser && styles.msgRowRight]}>
                {!isUser && <Image source={{ uri: IMAGES.recent1 }} style={styles.botAvatar} />}
                <View style={[styles.bubble, isUser ? styles.bubbleUser : styles.bubbleAgent]}>
                  {item.type === 'text' && (
                    <Text style={[styles.bubbleText, isUser && styles.bubbleTextUser]}>
                      {item.text}
                    </Text>
                  )}
                  {item.type === 'voucher' && item.voucher && (
                    <View style={styles.voucherBubble}>
                      <Icon family="mci" name="ticket-percent" size={24} color={Colors.primary} />
                      <Text style={styles.voucherCode}>{item.voucher.code}</Text>
                      <Text style={styles.voucherDisc}>{item.voucher.discount}</Text>
                      <TouchableOpacity style={styles.copyBtn}>
                        <Icon family="feather" name="copy" size={14} color={Colors.primary} />
                        <Text style={styles.copyText}>Copy Code</Text>
                      </TouchableOpacity>
                    </View>
                  )}
                </View>
              </View>
            );
          }}
          ListFooterComponent={typing ? (
            <View style={styles.msgRow}>
              <Image source={{ uri: IMAGES.recent1 }} style={styles.botAvatar} />
              <View style={[styles.bubble, styles.bubbleAgent, styles.typingBubble]}>
                {dotAnim.map((d, i) => (
                  <Animated.View key={i} style={[styles.typingDot, { transform: [{ translateY: d }] }]} />
                ))}
              </View>
            </View>
          ) : null}
        />

        {/* Input */}
        <View style={styles.inputBar}>
          <TouchableOpacity style={styles.attachBtn}>
            <Icon family="feather" name="paperclip" size={20} color={Colors.gray} />
          </TouchableOpacity>
          <TextInput
            style={styles.chatInput}
            placeholder="Type a message..."
            placeholderTextColor={Colors.mediumGray}
            value={input}
            onChangeText={setInput}
            multiline
            returnKeyType="send"
          />
          <TouchableOpacity
            style={[styles.sendBtn, !input.trim() && { opacity: 0.5 }]}
            disabled={!input.trim()}
            onPress={() => sendMessage(input.trim())}
          >
            <Icon family="feather" name="send" size={18} color={Colors.white} />
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe:            { flex: 1, backgroundColor: Colors.white },
  chatHeader:      { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingTop: 12, paddingBottom: 16 },
  chatBackBtn:     { width: 36, height: 36, borderRadius: 18, backgroundColor: 'rgba(255,255,255,0.2)', justifyContent: 'center', alignItems: 'center' },
  chatAgentInfo:   { flexDirection: 'row', alignItems: 'center', gap: 10 },
  agentAvatar:     { width: 40, height: 40, borderRadius: 20, borderWidth: 2, borderColor: Colors.white },
  agentName:       { fontFamily: Fonts.bold, fontSize: 15, color: Colors.white },
  onlineRow:       { flexDirection: 'row', alignItems: 'center', gap: 4 },
  onlineDot:       { width: 7, height: 7, borderRadius: 3.5, backgroundColor: Colors.success },
  onlineText:      { fontFamily: Fonts.regular, fontSize: 12, color: 'rgba(255,255,255,0.85)' },
  connectTitle:    { fontFamily: Fonts.bold, fontSize: FontSizes.md, color: Colors.white },
  // Questions
  questionsWrap:   { flex: 1, padding: 20 },
  botBubble:       { flexDirection: 'row', gap: 10, marginBottom: 20 },
  botAvatar:       { width: 32, height: 32, borderRadius: 16 },
  bubbleContent:   { flex: 1, backgroundColor: Colors.lightGray, borderRadius: 18, borderTopLeftRadius: 4, padding: 14 },
  qBtnGroup:       { gap: 10 },
  qBtn:            { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', backgroundColor: Colors.white, borderRadius: 14, padding: 16, borderWidth: 1.5, borderColor: Colors.border },
  qBtnText:        { fontFamily: Fonts.medium, fontSize: 14, color: Colors.black, flex: 1 },
  qPageHint:       { fontFamily: Fonts.regular, fontSize: 12, color: Colors.gray, textAlign: 'center', marginTop: 16 },
  qTypePref:       { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, marginTop: 20 },
  qTypeText:       { fontFamily: Fonts.medium, fontSize: 14, color: Colors.gray },
  // Connecting
  connectWrap:     { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12 },
  connectText:     { fontFamily: Fonts.bold, fontSize: FontSizes.lg, color: Colors.black },
  connectSub:      { fontFamily: Fonts.regular, fontSize: 14, color: Colors.gray },
  agentPreview:    { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: Colors.lightGray, borderRadius: 16, padding: 14, marginTop: 16 },
  agentPreviewImg: { width: 48, height: 48, borderRadius: 24 },
  agentPreviewName: { fontFamily: Fonts.bold, fontSize: 15, color: Colors.black },
  agentPreviewRole: { fontFamily: Fonts.regular, fontSize: 12, color: Colors.gray, marginTop: 2 },
  // Chat
  msgList:    { padding: 16, gap: 10 },
  msgRow:     { flexDirection: 'row', alignItems: 'flex-end', gap: 8 },
  msgRowRight: { flexDirection: 'row-reverse' },
  bubble:     { maxWidth: '75%', borderRadius: 18, padding: 14 },
  bubbleAgent: { backgroundColor: Colors.lightGray, borderBottomLeftRadius: 4 },
  bubbleUser:  { backgroundColor: Colors.primary, borderBottomRightRadius: 4 },
  bubbleText:  { fontFamily: Fonts.regular, fontSize: 14, color: Colors.black, lineHeight: 21 },
  bubbleTextUser: { color: Colors.white },
  voucherBubble: { alignItems: 'center', gap: 6 },
  voucherCode:  { fontFamily: Fonts.bold, fontSize: 20, color: Colors.primary, letterSpacing: 1.5 },
  voucherDisc:  { fontFamily: Fonts.regular, fontSize: 13, color: Colors.gray },
  copyBtn:      { flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: Colors.primaryLight, paddingHorizontal: 14, paddingVertical: 7, borderRadius: 12, marginTop: 4 },
  copyText:     { fontFamily: Fonts.semibold, fontSize: 13, color: Colors.primary },
  typingBubble: { flexDirection: 'row', gap: 5, paddingHorizontal: 16, paddingVertical: 14 },
  typingDot:    { width: 8, height: 8, borderRadius: 4, backgroundColor: Colors.mediumGray },
  inputBar:     { flexDirection: 'row', alignItems: 'flex-end', gap: 10, paddingHorizontal: 16, paddingVertical: 12, paddingBottom: 24, borderTopWidth: 1, borderTopColor: Colors.border },
  attachBtn:    { width: 40, height: 40, borderRadius: 20, backgroundColor: Colors.lightGray, justifyContent: 'center', alignItems: 'center' },
  chatInput:    { flex: 1, backgroundColor: Colors.lightGray, borderRadius: 20, paddingHorizontal: 16, paddingVertical: 10, fontFamily: Fonts.regular, fontSize: 15, color: Colors.black, maxHeight: 100 },
  sendBtn:      { width: 44, height: 44, borderRadius: 22, backgroundColor: Colors.primary, justifyContent: 'center', alignItems: 'center' },
  // Rating
  ratingWrap:       { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 32 },
  ratingTitle:      { fontFamily: Fonts.bold, fontSize: FontSizes.xxl, color: Colors.black, textAlign: 'center', marginTop: 16, marginBottom: 10 },
  ratingSub:        { fontFamily: Fonts.regular, fontSize: 15, color: Colors.gray, textAlign: 'center', marginBottom: 28 },
  ratingStars:      { flexDirection: 'row', gap: 10, marginBottom: 12 },
  ratingLabel:      { fontFamily: Fonts.semibold, fontSize: 16, color: '#FFB800', marginBottom: 28 },
  ratedWrap:        { alignItems: 'center', gap: 12 },
  ratedText:        { fontFamily: Fonts.semibold, fontSize: 16, color: Colors.success },
  closeBtn:         { backgroundColor: Colors.primary, paddingHorizontal: 28, paddingVertical: 14, borderRadius: 28, marginTop: 8 },
  closeBtnText:     { fontFamily: Fonts.bold, fontSize: 15, color: Colors.white },
  submitRatingBtn:  { width: '100%', backgroundColor: Colors.primary, height: 56, borderRadius: 28, justifyContent: 'center', alignItems: 'center' },
  submitRatingText: { fontFamily: Fonts.bold, fontSize: 16, color: Colors.white },
});
import React, { useState, useRef } from 'react';
import {
  View, Text, StyleSheet, FlatList, TextInput,
  TouchableOpacity, Image, KeyboardAvoidingView, Platform,
} from 'react-native';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as ImagePicker from 'expo-image-picker';
import { Icon }       from '@/components/ui/Icon';
import { useVoucher } from '@/store/VoucherContext';
import { useToast }   from '@/components/ui/Toast';
import { copyText, hapticLight, hapticSuccess } from '@/utils/actions';
import { Colors } from '@/constants/Colors';
import { Fonts, FontSizes } from '@/constants/Typography';
import { IMAGES } from '@/constants/Images';

type Msg = {
  id: string; from: 'user' | 'bot'; text?: string;
  img?: string; isVoucher?: boolean; voucherCode?: string;
};

const QUICK  = ['Où est ma commande ?', 'Retour & remboursement', 'Problème de paiement', 'Annuler une commande'];
const BOT_AVATAR = IMAGES.recent2;

const INIT_MSGS: Msg[] = [
  { id: '1', from: 'bot', text: 'Bonjour ! 👋 Je suis l\'assistant Shoppe. Comment puis-je t\'aider aujourd\'hui ?' },
  { id: '2', from: 'bot', text: 'Tu peux me poser des questions sur ta commande, les retours, ou tout autre sujet. Je suis là pour toi ! 😊' },
];

export default function ChatScreen() {
  const { saveVoucher } = useVoucher();
  const toast = useToast();
  const listRef = useRef<FlatList>(null);

  const [msgs,       setMsgs]      = useState<Msg[]>(INIT_MSGS);
  const [text,       setText]      = useState('');
  const [connected,  setConnected] = useState(false);
  const [rated,      setRated]     = useState(false);
  const [rating,     setRating]    = useState(0);

  const addMsg = (msg: Omit<Msg, 'id'>) => {
    const newMsg = { ...msg, id: Date.now().toString() };
    setMsgs((p) => [...p, newMsg]);
    setTimeout(() => listRef.current?.scrollToEnd({ animated: true }), 150);
    return newMsg;
  };

  const handleSend = () => {
    if (!text.trim()) return;
    hapticLight();
    const userText = text;
    setText('');
    addMsg({ from: 'user', text: userText });
    setTimeout(() => {
      const lower = userText.toLowerCase();
      if (lower.includes('commande') || lower.includes('livraison')) {
        addMsg({ from: 'bot', text: 'Je consulte le statut de ta commande... Ta commande #SH64466 est en transit. Livraison prévue vendredi !' });
      } else if (lower.includes('retour') || lower.includes('remboursement')) {
        addMsg({ from: 'bot', text: 'Pour un retour, tu as 30 jours à partir de la réception. Je vais créer une étiquette de retour pour toi. Quel article souhaites-tu retourner ?' });
      } else if (lower.includes('voucher') || lower.includes('promo') || lower.includes('code')) {
        addMsg({ from: 'bot', text: 'Voici un voucher exclusif pour toi ! 🎁', isVoucher: true, voucherCode: 'CHAT15' });
      } else if (lower.includes('annul')) {
        addMsg({ from: 'bot', text: 'Je vérifie si ta commande peut encore être annulée... Ta commande est déjà en préparation, l\'annulation n\'est plus possible. Je peux initier un retour dès réception si tu le souhaites.' });
      } else {
        addMsg({ from: 'bot', text: 'Merci pour ta question ! Un de nos agents va reprendre cette conversation dans quelques instants. Temps d\'attente estimé : 2 minutes ⏱' });
        if (!connected) setTimeout(() => { setConnected(true); addMsg({ from: 'bot', text: '✅ Agent Sarah connecté. Bonjour ! Comment puis-je t\'aider ?' }); }, 3000);
      }
    }, 800);
  };

  const handleQuick = (q: string) => {
    hapticLight();
    setText(q);
    setTimeout(() => handleSend(), 100);
  };

  // ✅ Attach — ImagePicker réel
  const handleAttach = async () => {
    hapticLight();
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      quality: 0.7,
    });
    if (!result.canceled) {
      addMsg({ from: 'user', img: result.assets[0].uri });
      setTimeout(() => addMsg({ from: 'bot', text: 'J\'ai bien reçu ton image. Je vais vérifier ça avec notre équipe technique !' }), 1000);
    }
  };

  // ✅ Copy voucher avec Clipboard réel
  const handleCopyVoucher = async (code: string) => {
    await copyText(code);
    const voucher = { code, discount: 15, type: 'percent' as const, description: '15% code chat exclusif', expires: 'Dans 7 jours' };
    saveVoucher(voucher);
    toast.success(`Code "${code}" copié ! 🎉`, 'Ajouté à tes vouchers automatiquement');
  };

  const handleRate = (r: number) => {
    setRating(r);
    setRated(true);
    hapticSuccess();
    toast.success('Merci pour ton avis ! ⭐', `Tu as donné ${r}/5 étoiles`);
    setTimeout(() => router.back(), 1500);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Icon name="arrow-back" size={22} color={Colors.black} />
        </TouchableOpacity>
        <View style={styles.headerCenter}>
          <Image source={{ uri: BOT_AVATAR }} style={styles.botAvatar} />
          <View>
            <Text style={styles.botName}>Support Shoppe</Text>
            <View style={styles.onlineRow}>
              <View style={styles.onlineDot} />
              <Text style={styles.onlineText}>{connected ? 'Agent connecté' : 'Bot · En ligne'}</Text>
            </View>
          </View>
        </View>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.push('/order-status')}>
          <Icon family="mci" name="truck-fast-outline" size={22} color={Colors.primary} />
        </TouchableOpacity>
      </View>

      {/* Messages */}
      <FlatList
        ref={listRef}
        data={msgs}
        keyExtractor={(m) => m.id}
        contentContainerStyle={styles.msgList}
        showsVerticalScrollIndicator={false}
        ListFooterComponent={
          !rated ? (
            <View style={styles.ratingCard}>
              <Text style={styles.ratingTitle}>Comment s'est passé cet échange ?</Text>
              <View style={styles.starsRow}>
                {[1, 2, 3, 4, 5].map((r) => (
                  <TouchableOpacity key={r} onPress={() => handleRate(r)}>
                    <Text style={{ fontSize: 30, opacity: r <= rating ? 1 : 0.3 }}>⭐</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          ) : (
            <View style={styles.ratedCard}>
              <Icon family="ion" name="checkmark-circle" size={24} color={Colors.success} />
              <Text style={styles.ratedText}>Merci pour ton retour !</Text>
            </View>
          )
        }
        renderItem={({ item }) => {
          const isUser = item.from === 'user';
          return (
            <View style={[styles.msgRow, isUser && styles.msgRowUser]}>
              {!isUser && <Image source={{ uri: BOT_AVATAR }} style={styles.msgAvatar} />}
              <View style={[styles.bubble, isUser ? styles.bubbleUser : styles.bubbleBot]}>
                {item.img ? (
                  <Image source={{ uri: item.img }} style={styles.msgImg} />
                ) : item.isVoucher ? (
                  <View>
                    <Text style={styles.msgText}>{item.text}</Text>
                    <View style={styles.voucherBubble}>
                      <Icon family="mci" name="ticket-percent-outline" size={18} color={Colors.primary} />
                      <Text style={styles.voucherCode}>{item.voucherCode}</Text>
                      {/* ✅ Copy voucher avec Clipboard */}
                      <TouchableOpacity
                        style={styles.copyVoucherBtn}
                        onPress={() => handleCopyVoucher(item.voucherCode!)}
                      >
                        <Icon family="feather" name="copy" size={14} color={Colors.primary} />
                        <Text style={styles.copyVoucherText}>Copier</Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                ) : (
                  <Text style={[styles.msgText, isUser && styles.msgTextUser]}>
                    {item.text}
                  </Text>
                )}
              </View>
            </View>
          );
        }}
      />

      {/* Questions rapides */}
      {msgs.length <= 3 && (
        <View style={styles.quickArea}>
          <FlatList
            horizontal data={QUICK} keyExtractor={(q) => q}
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingHorizontal: 16, gap: 8 }}
            renderItem={({ item }) => (
              <TouchableOpacity style={styles.quickChip} onPress={() => handleQuick(item)}>
                <Text style={styles.quickText}>{item}</Text>
              </TouchableOpacity>
            )}
          />
        </View>
      )}

      {/* Input */}
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <View style={styles.inputBar}>
          {/* ✅ Attach actif */}
          <TouchableOpacity style={styles.attachBtn} onPress={handleAttach}>
            <Icon family="ion" name="attach" size={22} color={Colors.gray} />
          </TouchableOpacity>
          <View style={styles.inputBox}>
            <TextInput
              style={styles.input}
              placeholder="Écris un message..."
              placeholderTextColor={Colors.mediumGray}
              value={text}
              onChangeText={setText}
              multiline
            />
          </View>
          <TouchableOpacity
            style={[styles.sendBtn, !text.trim() && styles.sendBtnOff]}
            onPress={handleSend}
            disabled={!text.trim()}
          >
            <Icon family="ion" name="send" size={18} color={Colors.white} />
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe:            { flex: 1, backgroundColor: Colors.white },
  header:          { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: Colors.border },
  backBtn:         { width: 40, height: 40, borderRadius: 20, backgroundColor: Colors.lightGray, justifyContent: 'center', alignItems: 'center' },
  headerCenter:    { flexDirection: 'row', alignItems: 'center', gap: 10 },
  botAvatar:       { width: 38, height: 38, borderRadius: 19, borderWidth: 2, borderColor: Colors.success },
  botName:         { fontFamily: Fonts.bold, fontSize: 15, color: Colors.black },
  onlineRow:       { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 2 },
  onlineDot:       { width: 6, height: 6, borderRadius: 3, backgroundColor: Colors.success },
  onlineText:      { fontFamily: Fonts.regular, fontSize: 11, color: Colors.gray },
  msgList:         { paddingHorizontal: 16, paddingVertical: 12, gap: 12 },
  msgRow:          { flexDirection: 'row', alignItems: 'flex-end', gap: 8 },
  msgRowUser:      { justifyContent: 'flex-end' },
  msgAvatar:       { width: 28, height: 28, borderRadius: 14 },
  bubble:          { maxWidth: '75%', borderRadius: 18, padding: 12 },
  bubbleBot:       { backgroundColor: Colors.lightGray, borderBottomLeftRadius: 4 },
  bubbleUser:      { backgroundColor: Colors.primary, borderBottomRightRadius: 4 },
  msgText:         { fontFamily: Fonts.regular, fontSize: 14, color: Colors.black, lineHeight: 20 },
  msgTextUser:     { color: Colors.white },
  msgImg:          { width: 180, height: 180, borderRadius: 12, resizeMode: 'cover' },
  voucherBubble:   { flexDirection: 'row', alignItems: 'center', gap: 8, backgroundColor: Colors.white, borderRadius: 12, padding: 10, marginTop: 8, borderWidth: 1.5, borderColor: Colors.primary },
  voucherCode:     { fontFamily: Fonts.bold, fontSize: 14, color: Colors.primary, flex: 1, letterSpacing: 1 },
  copyVoucherBtn:  { flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: Colors.primaryLight, paddingHorizontal: 10, paddingVertical: 5, borderRadius: 10 },
  copyVoucherText: { fontFamily: Fonts.bold, fontSize: 11, color: Colors.primary },
  ratingCard:      { alignItems: 'center', padding: 20, margin: 16, backgroundColor: Colors.lightGray, borderRadius: 20 },
  ratingTitle:     { fontFamily: Fonts.semibold, fontSize: 15, color: Colors.black, marginBottom: 12 },
  starsRow:        { flexDirection: 'row', gap: 8 },
  ratedCard:       { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, padding: 16, backgroundColor: Colors.success + '18', margin: 16, borderRadius: 16 },
  ratedText:       { fontFamily: Fonts.bold, fontSize: 15, color: Colors.success },
  quickArea:       { paddingVertical: 10, borderTopWidth: 1, borderTopColor: Colors.border },
  quickChip:       { backgroundColor: Colors.primaryLight, paddingHorizontal: 14, paddingVertical: 9, borderRadius: 20, borderWidth: 1.5, borderColor: Colors.primary },
  quickText:       { fontFamily: Fonts.medium, fontSize: 12, color: Colors.primary },
  inputBar:        { flexDirection: 'row', alignItems: 'flex-end', paddingHorizontal: 12, paddingVertical: 10, paddingBottom: 28, gap: 8, borderTopWidth: 1, borderTopColor: Colors.border, backgroundColor: Colors.white },
  attachBtn:       { width: 42, height: 42, borderRadius: 21, backgroundColor: Colors.lightGray, justifyContent: 'center', alignItems: 'center' },
  inputBox:        { flex: 1, backgroundColor: Colors.lightGray, borderRadius: 22, paddingHorizontal: 16, paddingVertical: 10, minHeight: 42, maxHeight: 120 },
  input:           { fontFamily: Fonts.regular, fontSize: 14, color: Colors.black },
  sendBtn:         { width: 42, height: 42, borderRadius: 21, backgroundColor: Colors.primary, justifyContent: 'center', alignItems: 'center' },
  sendBtnOff:      { backgroundColor: Colors.mediumGray },
});
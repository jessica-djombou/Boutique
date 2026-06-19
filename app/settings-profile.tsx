import React, { useState } from 'react';
import {
  View, Text, StyleSheet, TextInput, TouchableOpacity,
  Image, ScrollView, Animated,
} from 'react-native';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as ImagePicker from 'expo-image-picker';
import { Icon }     from '@/components/ui/Icon';
import { useAuth }  from '@/store/AuthContext';
import { useToast } from '@/components/ui/Toast';
import { hapticLight, hapticSuccess } from '@/utils/actions';
import { Colors } from '@/constants/Colors';
import { Fonts, FontSizes } from '@/constants/Typography';
import { IMAGES } from '@/constants/Images';

export default function SettingsProfileScreen() {
  const { user, updateUser } = useAuth();
  const toast = useToast();

  const [firstName, setFirstName] = useState(user?.firstName ?? '');
  const [lastName,  setLastName]  = useState(user?.lastName  ?? '');
  const [email,     setEmail]     = useState(user?.email     ?? '');
  const [phone,     setPhone]     = useState(user?.phone     ?? '');
  const [avatar,    setAvatar]    = useState(user?.avatar    ?? IMAGES.avatar);
  const [saved,     setSaved]     = useState(false);
  const checkAnim = useState(new Animated.Value(0))[0];

  // ✅ Changer l'avatar avec ImagePicker
  const handlePickAvatar = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });
    if (!result.canceled) {
      hapticSuccess();
      setAvatar(result.assets[0].uri);
    }
  };

  // ✅ Save met à jour AuthContext
  const handleSave = () => {
    if (!firstName.trim()) { toast.error('Prénom requis', 'Saisis ton prénom'); return; }
    if (!email.trim())     { toast.error('Email requis', 'Saisis ton email'); return; }
    hapticSuccess();
    // Met à jour le contexte Auth
    updateUser({ firstName, lastName, email, phone, avatar });
    setSaved(true);
    Animated.sequence([
      Animated.spring(checkAnim, { toValue: 1, tension: 60, friction: 6, useNativeDriver: true }),
      Animated.delay(1000),
    ]).start(() => {
      setSaved(false);
      checkAnim.setValue(0);
      toast.success('Profil mis à jour ! ✅');
      router.back();
    });
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Icon name="arrow-back" size={22} color={Colors.black} />
        </TouchableOpacity>
        <Text style={styles.title}>Modifier le profil</Text>
        <TouchableOpacity onPress={handleSave} disabled={saved}>
          {saved ? (
            <Animated.View style={{ transform: [{ scale: checkAnim }] }}>
              <Icon family="ion" name="checkmark-circle" size={28} color={Colors.success} />
            </Animated.View>
          ) : (
            <Text style={styles.saveText}>Sauvegarder</Text>
          )}
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Avatar */}
        <View style={styles.avatarSection}>
          <TouchableOpacity style={styles.avatarWrap} onPress={handlePickAvatar}>
            <Image source={{ uri: avatar }} style={styles.avatar} />
            <View style={styles.avatarEdit}>
              <Icon family="feather" name="camera" size={14} color={Colors.white} />
            </View>
          </TouchableOpacity>
          <TouchableOpacity onPress={handlePickAvatar}>
            <Text style={styles.changePhotoText}>Changer la photo</Text>
          </TouchableOpacity>
        </View>

        {/* Formulaire */}
        <View style={styles.form}>
          {[
            { label: 'Prénom',    value: firstName, setter: setFirstName, placeholder: 'Ton prénom',    icon: 'person-outline',       key: 'first' },
            { label: 'Nom',       value: lastName,  setter: setLastName,  placeholder: 'Ton nom',       icon: 'person-outline',       key: 'last'  },
            { label: 'Email',     value: email,     setter: setEmail,     placeholder: 'ton@email.com', icon: 'mail-outline',          key: 'email', keyboardType: 'email-address' },
            { label: 'Téléphone', value: phone,     setter: setPhone,     placeholder: '+237 6XX XXX',  icon: 'call-outline',          key: 'phone', keyboardType: 'phone-pad' },
          ].map((f) => (
            <View key={f.key} style={styles.fieldWrap}>
              <Text style={styles.fieldLabel}>{f.label}</Text>
              <View style={styles.fieldBox}>
                <Icon family="ion" name={f.icon as any} size={18} color={Colors.gray} />
                <TextInput
                  style={styles.fieldInput}
                  value={f.value}
                  onChangeText={f.setter}
                  placeholder={f.placeholder}
                  placeholderTextColor={Colors.mediumGray}
                  keyboardType={(f as any).keyboardType ?? 'default'}
                  autoCapitalize={f.key === 'email' ? 'none' : 'words'}
                />
                {f.value.length > 0 && (
                  <Icon family="ion" name="checkmark-circle" size={18} color={Colors.success} />
                )}
              </View>
            </View>
          ))}
        </View>

        {/* Connexions sociales */}
        <View style={styles.socialSection}>
          <Text style={styles.socialTitle}>Comptes liés</Text>
          <TouchableOpacity
            style={styles.socialRow}
            onPress={() => toast.info('Google', 'Connexion Google bientôt disponible')}
          >
            <View style={[styles.socialIcon, { backgroundColor: '#FFF0EC' }]}>
              <Text style={{ fontSize: 20 }}>🔴</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.socialLabel}>Google</Text>
              <Text style={styles.socialSub}>Non connecté</Text>
            </View>
            <Text style={styles.connectText}>Connecter</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.socialRow}
            onPress={() => toast.info('Apple', 'Connexion Apple bientôt disponible')}
          >
            <View style={[styles.socialIcon, { backgroundColor: '#F5F5F5' }]}>
              <Text style={{ fontSize: 20 }}>🍎</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.socialLabel}>Apple</Text>
              <Text style={styles.socialSub}>Non connecté</Text>
            </View>
            <Text style={styles.connectText}>Connecter</Text>
          </TouchableOpacity>
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>

      {/* Bouton Sauvegarder en bas */}
      <View style={styles.footer}>
        <TouchableOpacity
          style={[styles.saveBtn, saved && styles.saveBtnDone]}
          onPress={handleSave}
          disabled={saved}
        >
          {saved ? (
            <>
              <Icon family="ion" name="checkmark" size={20} color={Colors.white} />
              <Text style={styles.saveBtnText}>Sauvegardé !</Text>
            </>
          ) : (
            <>
              <Icon family="feather" name="save" size={18} color={Colors.white} />
              <Text style={styles.saveBtnText}>Sauvegarder les modifications</Text>
            </>
          )}
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe:           { flex: 1, backgroundColor: Colors.white },
  header:         { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingVertical: 12 },
  backBtn:        { width: 40, height: 40, borderRadius: 20, backgroundColor: Colors.lightGray, justifyContent: 'center', alignItems: 'center' },
  title:          { fontFamily: Fonts.bold, fontSize: FontSizes.lg, color: Colors.black },
  saveText:       { fontFamily: Fonts.bold, fontSize: 14, color: Colors.primary },
  avatarSection:  { alignItems: 'center', paddingVertical: 24 },
  avatarWrap:     { position: 'relative', marginBottom: 12 },
  avatar:         { width: 100, height: 100, borderRadius: 50, borderWidth: 3, borderColor: Colors.primaryLight },
  avatarEdit:     { position: 'absolute', bottom: 0, right: 0, width: 32, height: 32, borderRadius: 16, backgroundColor: Colors.primary, justifyContent: 'center', alignItems: 'center', borderWidth: 2, borderColor: Colors.white },
  changePhotoText:{ fontFamily: Fonts.semibold, fontSize: 14, color: Colors.primary },
  form:           { paddingHorizontal: 20, gap: 16 },
  fieldWrap:      {},
  fieldLabel:     { fontFamily: Fonts.semibold, fontSize: 13, color: Colors.black, marginBottom: 8 },
  fieldBox:       { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: Colors.lightGray, borderRadius: 16, paddingHorizontal: 16, height: 54 },
  fieldInput:     { flex: 1, fontFamily: Fonts.regular, fontSize: 15, color: Colors.black },
  socialSection:  { marginHorizontal: 20, marginTop: 24 },
  socialTitle:    { fontFamily: Fonts.bold, fontSize: FontSizes.md, color: Colors.black, marginBottom: 12 },
  socialRow:      { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 14, backgroundColor: Colors.lightGray, borderRadius: 16, marginBottom: 10 },
  socialIcon:     { width: 44, height: 44, borderRadius: 22, justifyContent: 'center', alignItems: 'center' },
  socialLabel:    { fontFamily: Fonts.semibold, fontSize: 14, color: Colors.black },
  socialSub:      { fontFamily: Fonts.regular, fontSize: 12, color: Colors.gray, marginTop: 2 },
  connectText:    { fontFamily: Fonts.bold, fontSize: 13, color: Colors.primary },
  footer:         { paddingHorizontal: 20, paddingVertical: 16, paddingBottom: 32, borderTopWidth: 1, borderTopColor: Colors.border },
  saveBtn:        { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10, backgroundColor: Colors.primary, height: 56, borderRadius: 28, shadowColor: Colors.primary, shadowOpacity: 0.3, shadowOffset: { width: 0, height: 6 }, shadowRadius: 12, elevation: 5 },
  saveBtnDone:    { backgroundColor: Colors.success },
  saveBtnText:    { fontFamily: Fonts.bold, fontSize: 16, color: Colors.white },
});
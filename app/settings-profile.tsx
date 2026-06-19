import { AppInput } from '@/components/ui/AppInput';
import { Icon } from '@/components/ui/Icon';
import { PhoneInput } from '@/components/ui/PhoneInput';
import { Colors } from '@/constants/Colors';
import { IMAGES } from '@/constants/Images';
import { Fonts, FontSizes } from '@/constants/Typography';
import { useAuth } from '@/store/AuthContext';
import * as ImagePicker from 'expo-image-picker';
import { router } from 'expo-router';
import React, { useState } from 'react';
import {
    Image,
    KeyboardAvoidingView, Platform,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function SettingsProfileScreen() {
  const { user } = useAuth();
  const [name,   setName]   = useState(user?.firstName ?? '');
  const [email,  setEmail]  = useState(user?.email ?? '');
  const [phone,  setPhone]  = useState(user?.phone ?? '');
  const [avatar, setAvatar] = useState(user?.avatar ?? IMAGES.avatar);
  const [saved,  setSaved]  = useState(false);

  const pickAvatar = async () => {
    const r = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'], allowsEditing: true, aspect: [1, 1], quality: 0.8,
    });
    if (!r.canceled) setAvatar(r.assets[0].uri);
  };

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => { setSaved(false); router.back(); }, 1500);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Icon name="arrow-back" size={22} color={Colors.black} />
        </TouchableOpacity>
        <Text style={styles.title}>Edit Profile</Text>
        <TouchableOpacity onPress={handleSave}>
          <Text style={styles.saveText}>Save</Text>
        </TouchableOpacity>
      </View>

      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
          {/* Avatar */}
          <View style={styles.avatarSection}>
            <View style={styles.avatarWrap}>
              <Image source={{ uri: avatar }} style={styles.avatar} />
              <TouchableOpacity style={styles.editAvatarBtn} onPress={pickAvatar}>
                <Icon family="feather" name="camera" size={16} color={Colors.white} />
              </TouchableOpacity>
            </View>
            <Text style={styles.changePhotoText}>Change Photo</Text>
          </View>

          {saved && (
            <View style={styles.savedBanner}>
              <Icon family="ion" name="checkmark-circle" size={18} color={Colors.success} />
              <Text style={styles.savedText}>Profile updated successfully!</Text>
            </View>
          )}

          <Text style={styles.fieldLabel}>Full Name</Text>
          <AppInput placeholder="Your name" value={name} onChangeText={setName} autoCapitalize="words" />

          <Text style={styles.fieldLabel}>Email Address</Text>
          <AppInput placeholder="Email" value={email} onChangeText={setEmail} keyboardType="email-address" />

          <Text style={styles.fieldLabel}>Phone Number</Text>
          <PhoneInput value={phone} onChangeText={setPhone} />

          <View style={styles.divider} />
          <Text style={styles.fieldLabel}>Linked Accounts</Text>
          {[
            { icon: 'google', family: 'ant', label: 'Google', connected: true, color: '#EA4335' },
            { icon: 'apple1', family: 'ant', label: 'Apple',  connected: false, color: '#000' },
          ].map((acc) => (
            <View key={acc.label} style={styles.linkedRow}>
              <Icon family={acc.family as any} name={acc.icon} size={22} color={acc.color} />
              <Text style={styles.linkedLabel}>{acc.label}</Text>
              <TouchableOpacity style={[styles.linkedBtn, acc.connected && styles.linkedBtnOn]}>
                <Text style={[styles.linkedBtnText, acc.connected && styles.linkedBtnTextOn]}>
                  {acc.connected ? 'Connected' : 'Connect'}
                </Text>
              </TouchableOpacity>
            </View>
          ))}
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe:            { flex: 1, backgroundColor: Colors.white },
  header:          { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingVertical: 12 },
  backBtn:         { width: 40, height: 40, borderRadius: 20, backgroundColor: Colors.lightGray, justifyContent: 'center', alignItems: 'center' },
  title:           { fontFamily: Fonts.bold, fontSize: FontSizes.lg, color: Colors.black },
  saveText:        { fontFamily: Fonts.bold, fontSize: 15, color: Colors.primary },
  scroll:          { paddingHorizontal: 20, paddingBottom: 40 },
  avatarSection:   { alignItems: 'center', marginVertical: 24 },
  avatarWrap:      { position: 'relative' },
  avatar:          { width: 96, height: 96, borderRadius: 48, borderWidth: 3, borderColor: Colors.primaryLight },
  editAvatarBtn:   { position: 'absolute', bottom: 0, right: 0, width: 32, height: 32, borderRadius: 16, backgroundColor: Colors.primary, justifyContent: 'center', alignItems: 'center', borderWidth: 2.5, borderColor: Colors.white },
  changePhotoText: { fontFamily: Fonts.medium, fontSize: 14, color: Colors.primary, marginTop: 10 },
  savedBanner:     { flexDirection: 'row', alignItems: 'center', gap: 8, backgroundColor: Colors.success + '18', borderRadius: 12, padding: 12, marginBottom: 16 },
  savedText:       { fontFamily: Fonts.medium, fontSize: 14, color: Colors.success },
  fieldLabel:      { fontFamily: Fonts.semibold, fontSize: 14, color: Colors.black, marginBottom: 8, marginTop: 4 },
  divider:         { height: 1, backgroundColor: Colors.border, marginVertical: 20 },
  linkedRow:       { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: Colors.lightGray },
  linkedLabel:     { flex: 1, fontFamily: Fonts.medium, fontSize: 15, color: Colors.black },
  linkedBtn:       { paddingHorizontal: 14, paddingVertical: 7, borderRadius: 12, borderWidth: 1.5, borderColor: Colors.border },
  linkedBtnOn:     { backgroundColor: Colors.primaryLight, borderColor: Colors.primary },
  linkedBtnText:   { fontFamily: Fonts.semibold, fontSize: 13, color: Colors.gray },
  linkedBtnTextOn: { color: Colors.primary },
});
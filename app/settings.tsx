import { Icon } from '@/components/ui/Icon';
import { Colors } from '@/constants/Colors';
import { IMAGES } from '@/constants/Images';
import { Fonts, FontSizes } from '@/constants/Typography';
import { useAuth } from '@/store/AuthContext';
import { router } from 'expo-router';
import React from 'react';
import {
    Image,
    ScrollView,
    StyleSheet,
    Switch,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

type SettingItem = {
  icon: string; family?: string; label: string;
  value?: string; onPress?: () => void;
  isSwitch?: boolean; switchVal?: boolean;
  onToggle?: (v: boolean) => void; danger?: boolean;
};

function SettingRow({ icon, family = 'ion', label, value, onPress, isSwitch, switchVal, onToggle, danger }: SettingItem) {
  return (
    <TouchableOpacity style={styles.row} onPress={onPress} activeOpacity={onPress ? 0.7 : 1}>
      <View style={[styles.rowIcon, danger && styles.rowIconDanger]}>
        <Icon family={family as any} name={icon} size={19}
          color={danger ? Colors.danger : Colors.primary} />
      </View>
      <Text style={[styles.rowLabel, danger && { color: Colors.danger }]}>{label}</Text>
      {isSwitch
        ? <Switch value={switchVal} onValueChange={onToggle}
            trackColor={{ true: Colors.primary }} thumbColor={Colors.white} />
        : <>
            {value && <Text style={styles.rowValue}>{value}</Text>}
            {!danger && <Icon family="ion" name="chevron-forward" size={16} color={Colors.mediumGray} />}
          </>
      }
    </TouchableOpacity>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{title}</Text>
      <View style={styles.sectionCard}>{children}</View>
    </View>
  );
}

export default function SettingsScreen() {
  const { user, logout } = useAuth();
  const [notifs, setNotifs] = React.useState(true);
  const [darkMode, setDarkMode] = React.useState(false);

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Icon name="arrow-back" size={22} color={Colors.black} />
        </TouchableOpacity>
        <Text style={styles.title}>Settings</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Profile card */}
        <TouchableOpacity
          style={styles.profileCard}
          onPress={() => router.push('/settings-profile')}
        >
          <Image source={{ uri: user?.avatar ?? IMAGES.avatar }} style={styles.profileAvatar} />
          <View style={{ flex: 1 }}>
            <Text style={styles.profileName}>{user?.firstName ?? 'User'}</Text>
            <Text style={styles.profileEmail}>{user?.email ?? ''}</Text>
            <Text style={styles.profilePlan}>🏆 Gold Member</Text>
          </View>
          <Icon family="ion" name="chevron-forward" size={20} color={Colors.gray} />
        </TouchableOpacity>

        {/* Account */}
        <Section title="Account">
          <SettingRow icon="person-circle-outline"        label="Edit Profile"          onPress={() => router.push('/settings-profile')} />
          <SettingRow icon="lock-closed-outline"          label="Change Password"        onPress={() => router.push('/(auth)/new-password')} />
          <SettingRow icon="notifications-outline"        label="Notifications"          isSwitch switchVal={notifs} onToggle={setNotifs} />
          <SettingRow icon="shield-checkmark-outline"    label="Privacy & Security"      onPress={() => {}} />
        </Section>

        {/* Shopping */}
        <Section title="Shopping">
          <SettingRow icon="card-outline"   family="ion"  label="Payment Methods"  onPress={() => router.push('/payment-history')} />
          <SettingRow icon="location-outline"             label="Shipping Addresses" onPress={() => router.push('/manage-addresses')} />
          <SettingRow icon="resize-outline"               label="Size Guide"         onPress={() => router.push('/size-guide')} />
          <SettingRow icon="trophy-variant" family="mci"  label="Rewards & Points"   onPress={() => router.push('/rewards')} />
          <SettingRow icon="ticket-percent-outline" family="mci" label="My Vouchers" onPress={() => router.push('/my-vouchers')} />
        </Section>

        {/* Preferences */}
        <Section title="Preferences">
          <SettingRow icon="language-outline" family="mci"  label="Language"  value="English"     onPress={() => router.push({ pathname: '/choose-options', params: { type: 'language' } })} />
          <SettingRow icon="cash-multiple"    family="mci"  label="Currency"  value="USD ($)"     onPress={() => router.push({ pathname: '/choose-options', params: { type: 'currency' } })} />
          <SettingRow icon="earth-outline"    family="mci"  label="Country"   value="Cameroon"    onPress={() => router.push({ pathname: '/choose-options', params: { type: 'country'  } })} />
          <SettingRow icon="moon-outline"                   label="Dark Mode"  isSwitch switchVal={darkMode} onToggle={setDarkMode} />
        </Section>

        {/* Support */}
        <Section title="Support">
          <SettingRow icon="chatbubble-ellipses-outline" label="Live Chat Support"   onPress={() => router.push('/chat')} />
          <SettingRow icon="help-circle-outline"          label="Help Center"         onPress={() => {}} />
          <SettingRow icon="document-text-outline"        label="Terms of Service"    onPress={() => {}} />
          <SettingRow icon="information-circle-outline"  label="About Shoppe"         onPress={() => router.push('/about')} />
          <SettingRow icon="star-outline"                 label="Rate the App"         onPress={() => {}} />
        </Section>

        {/* Danger */}
        <Section title="Account Actions">
          <SettingRow icon="log-out-outline"  label="Logout"         onPress={logout}                          danger />
          <SettingRow icon="trash-outline"    label="Delete Account" onPress={() => router.push('/delete-account')} danger />
        </Section>

        <Text style={styles.version}>Shoppe v1.0.0 · SDK 54</Text>
        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe:           { flex: 1, backgroundColor: '#F5F5F7' },
  header:         { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingVertical: 12, backgroundColor: Colors.white },
  backBtn:        { width: 40, height: 40, borderRadius: 20, backgroundColor: Colors.lightGray, justifyContent: 'center', alignItems: 'center' },
  title:          { fontFamily: Fonts.bold, fontSize: FontSizes.lg, color: Colors.black },
  profileCard:    { flexDirection: 'row', alignItems: 'center', gap: 14, margin: 20, backgroundColor: Colors.white, borderRadius: 20, padding: 16, shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 12, elevation: 3 },
  profileAvatar:  { width: 60, height: 60, borderRadius: 30 },
  profileName:    { fontFamily: Fonts.bold, fontSize: FontSizes.md, color: Colors.black },
  profileEmail:   { fontFamily: Fonts.regular, fontSize: 13, color: Colors.gray, marginTop: 2 },
  profilePlan:    { fontFamily: Fonts.medium, fontSize: 12, color: Colors.primary, marginTop: 4 },
  section:        { marginHorizontal: 20, marginBottom: 16 },
  sectionTitle:   { fontFamily: Fonts.semibold, fontSize: 13, color: Colors.gray, marginBottom: 8, marginLeft: 4 },
  sectionCard:    { backgroundColor: Colors.white, borderRadius: 18, overflow: 'hidden' },
  row:            { flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 16, paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: Colors.lightGray },
  rowIcon:        { width: 36, height: 36, borderRadius: 18, backgroundColor: Colors.primaryLight, justifyContent: 'center', alignItems: 'center' },
  rowIconDanger:  { backgroundColor: '#FFF0F0' },
  rowLabel:       { flex: 1, fontFamily: Fonts.medium, fontSize: 15, color: Colors.black },
  rowValue:       { fontFamily: Fonts.regular, fontSize: 14, color: Colors.gray, marginRight: 6 },
  version:        { fontFamily: Fonts.regular, fontSize: 12, color: Colors.gray, textAlign: 'center', marginTop: 8 },
});
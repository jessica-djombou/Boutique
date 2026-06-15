import * as Haptics from 'expo-haptics';
import { Clipboard, Share } from 'react-native';

// ── Partage natif ─────────────────────────────────────
export const shareProduct = async (name: string, price: number) => {
  try {
    await Share.share({
      title: `Shoppe — ${name}`,
      message: `🛍️ Découvre "${name}" à $${price} sur Shoppe !\nTélécharge l'app : https://shoppe.app`,
    });
  } catch (e) {
    console.log('Share error:', e);
  }
};

export const shareApp = async () => {
  await Share.share({
    title: 'Shoppe — eCommerce App',
    message: '🛍️ Rejoins-moi sur Shoppe, la meilleure app shopping !\nhttps://shoppe.app',
  });
};

// ── Presse-papier ─────────────────────────────────────
export const copyToClipboard = async (text: string) => {
  Clipboard.setString(text);
  await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
};

// ── Haptics ───────────────────────────────────────────
export const hapticLight  = () => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
export const hapticMedium = () => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
export const hapticHeavy  = () => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
export const hapticSuccess = () => Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
export const hapticError   = () => Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
export const hapticWarning = () => Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
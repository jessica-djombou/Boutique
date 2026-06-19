import { Share, Linking, Alert } from 'react-native';
import * as Clipboard    from 'expo-clipboard';
import * as Haptics      from 'expo-haptics';
import * as StoreReview  from 'expo-store-review';

export const hapticLight   = () => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
export const hapticMedium  = () => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
export const hapticSuccess = () => Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
export const hapticError   = () => Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
export const hapticWarning = () => Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);

export const copyText = async (text: string) => {
  await Clipboard.setStringAsync(text);
  await hapticSuccess();
};

export const shareApp = () =>
  Share.share({
    title: 'Shoppe — eCommerce App',
    message: '🛍️ Rejoins-moi sur Shoppe, la meilleure app shopping !\nhttps://shoppe.app',
  });

export const shareProduct = (name: string, price: number) =>
  Share.share({
    title: `Shoppe — ${name}`,
    message: `🛍️ Découvre "${name}" à $${price} sur Shoppe !\nhttps://shoppe.app`,
  });

export const shareOrder = (orderNum: string, total: number) =>
  Share.share({
    title: 'Ma commande Shoppe',
    message: `🎉 Commande ${orderNum} — $${total.toFixed(2)}\nhttps://shoppe.app`,
  });

export const openURL = async (url: string) => {
  const can = await Linking.canOpenURL(url);
  if (can) Linking.openURL(url);
  else Alert.alert('Erreur', 'Impossible d\'ouvrir ce lien');
};

export const rateApp = async () => {
  const ok = await StoreReview.isAvailableAsync();
  if (ok) StoreReview.requestReview();
  else openURL('https://apps.apple.com/app/shoppe');
};
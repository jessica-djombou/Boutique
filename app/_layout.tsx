import { useEffect } from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import * as SplashScreen from 'expo-splash-screen';
import {
  useFonts, Poppins_300Light, Poppins_400Regular,
  Poppins_500Medium, Poppins_600SemiBold, Poppins_700Bold,
} from '@expo-google-fonts/poppins';
import { AuthProvider }     from '@/store/AuthContext';
import { CartProvider }     from '@/store/CartContext';
import { WishlistProvider } from '@/store/WishlistContext';
import { VoucherProvider }  from '@/store/VoucherContext';
import { AddressProvider }  from '@/store/AddressContext';
import { ToastProvider }    from '@/components/ui/Toast';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [fontsLoaded] = useFonts({
    'Poppins-Light':    Poppins_300Light,
    'Poppins-Regular':  Poppins_400Regular,
    'Poppins-Medium':   Poppins_500Medium,
    'Poppins-SemiBold': Poppins_600SemiBold,
    'Poppins-Bold':     Poppins_700Bold,
  });
  useEffect(() => { if (fontsLoaded) SplashScreen.hideAsync(); }, [fontsLoaded]);
  if (!fontsLoaded) return null;

  return (
    <AuthProvider>
      <CartProvider>
        <WishlistProvider>
          <VoucherProvider>
            <AddressProvider>
              <ToastProvider>
                <StatusBar style="auto" />
                <Stack screenOptions={{ headerShown: false }}>
                  <Stack.Screen name="index" />
                  <Stack.Screen name="(auth)" />
                  <Stack.Screen name="(onboarding)" />
                  <Stack.Screen name="(tabs)" />
                  <Stack.Screen name="flash-sale"       options={{ animation: 'slide_from_bottom' }} />
                  <Stack.Screen name="live"             options={{ animation: 'slide_from_bottom' }} />
                  <Stack.Screen name="story"            options={{ animation: 'fade', presentation: 'transparentModal' }} />
                  <Stack.Screen name="shop-clothing"    options={{ animation: 'slide_from_right' }} />
                  <Stack.Screen name="search"           options={{ animation: 'slide_from_right' }} />
                  <Stack.Screen name="filter"           options={{ animation: 'slide_from_bottom', presentation: 'modal' }} />
                  <Stack.Screen name="product"          options={{ animation: 'slide_from_right' }} />
                  <Stack.Screen name="reviews"          options={{ animation: 'slide_from_right' }} />
                  <Stack.Screen name="recently-viewed"  options={{ animation: 'slide_from_right' }} />
                  <Stack.Screen name="payment"          options={{ animation: 'slide_from_right' }} />
                  <Stack.Screen name="payment-method"   options={{ animation: 'slide_from_right' }} />
                  <Stack.Screen name="payment-history"  options={{ animation: 'slide_from_right' }} />
                  <Stack.Screen name="add-voucher"      options={{ animation: 'slide_from_bottom', presentation: 'modal' }} />
                  <Stack.Screen name="shipping"         options={{ animation: 'slide_from_right' }} />
                  <Stack.Screen name="payment-progress" options={{ animation: 'fade', gestureEnabled: false }} />
                  <Stack.Screen name="payment-success"  options={{ animation: 'fade', gestureEnabled: false }} />
                  <Stack.Screen name="payment-failed"   options={{ animation: 'fade' }} />
                  <Stack.Screen name="order-status"     options={{ animation: 'slide_from_right' }} />
                  <Stack.Screen name="write-review"     options={{ animation: 'slide_from_right' }} />
                  <Stack.Screen name="chat"             options={{ animation: 'slide_from_right' }} />
                  <Stack.Screen name="rewards"          options={{ animation: 'slide_from_right' }} />
                  <Stack.Screen name="my-vouchers"      options={{ animation: 'slide_from_right' }} />
                  <Stack.Screen name="settings"         options={{ animation: 'slide_from_right' }} />
                  <Stack.Screen name="settings-profile" options={{ animation: 'slide_from_right' }} />
                  <Stack.Screen name="settings-cards"   options={{ animation: 'slide_from_right' }} />
                  <Stack.Screen name="manage-addresses" options={{ animation: 'slide_from_right' }} />
                  <Stack.Screen name="edit-address"     options={{ animation: 'slide_from_right' }} />
                  <Stack.Screen name="choose-options"   options={{ animation: 'slide_from_right' }} />
                  <Stack.Screen name="size-guide"       options={{ animation: 'slide_from_right' }} />
                  <Stack.Screen name="delete-account"   options={{ animation: 'slide_from_right' }} />
                  <Stack.Screen name="about"            options={{ animation: 'slide_from_right' }} />
                </Stack>
              </ToastProvider>
            </AddressProvider>
          </VoucherProvider>
        </WishlistProvider>
      </CartProvider>
    </AuthProvider>
  );
}
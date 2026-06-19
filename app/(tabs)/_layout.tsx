import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { View, Text, StyleSheet, Platform } from 'react-native';
import { useCart }     from '@/store/CartContext';
import { useWishlist } from '@/store/WishlistContext';
import { Colors } from '@/constants/Colors';
import { Fonts } from '@/constants/Typography';

function Badge({ count }: { count: number }) {
  if (count === 0) return null;
  return (
    <View style={b.wrap}>
      <Text style={b.text}>{count > 9 ? '9+' : count}</Text>
    </View>
  );
}

const b = StyleSheet.create({
  wrap: { position: 'absolute', top: -4, right: -7, minWidth: 16, height: 16, borderRadius: 8, backgroundColor: Colors.danger, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 3, borderWidth: 1.5, borderColor: Colors.white },
  text: { fontFamily: Fonts.bold, fontSize: 8, color: Colors.white },
});

type IonName = React.ComponentProps<typeof Ionicons>['name'];

function TabIcon({ name, color, focused, badge }: {
  name: IonName; color: string; focused: boolean; badge?: number;
}) {
  return (
    <View style={{ width: 28, height: 28, justifyContent: 'center', alignItems: 'center' }}>
      <Ionicons
        name={focused ? name : `${name}-outline` as IonName}
        size={24}
        color={color}
      />
      {badge !== undefined && <Badge count={badge} />}
    </View>
  );
}

export default function TabsLayout() {
  const { itemCount } = useCart();
  const { count }     = useWishlist();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: Colors.primary,
        tabBarInactiveTintColor: Colors.gray,
        tabBarStyle: {
          backgroundColor: Colors.white,
          borderTopWidth: 0,
          elevation: 14,
          shadowColor: '#000',
          shadowOpacity: 0.08,
          shadowOffset: { width: 0, height: -4 },
          shadowRadius: 12,
          height: Platform.OS === 'ios' ? 84 : 64,
          paddingBottom: Platform.OS === 'ios' ? 24 : 8,
          paddingTop: 8,
        },
        tabBarLabelStyle: {
          fontFamily: 'Poppins-Medium',
          fontSize: 10,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Accueil',
          tabBarIcon: (p) => <TabIcon {...p} name="home" />,
        }}
      />
      <Tabs.Screen
        name="wishlist"
        options={{
          title: 'Favoris',
          tabBarIcon: (p) => <TabIcon {...p} name="heart" badge={count} />,
        }}
      />
      <Tabs.Screen
        name="shop"
        options={{
          title: 'Shop',
          tabBarIcon: (p) => <TabIcon {...p} name="storefront" />,
        }}
      />
      <Tabs.Screen
        name="cart"
        options={{
          title: 'Panier',
          tabBarIcon: (p) => <TabIcon {...p} name="bag" badge={itemCount} />,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profil',
          tabBarIcon: (p) => <TabIcon {...p} name="person-circle" />,
        }}
      />
      {/* Écrans cachés de la tabbar mais toujours dans le groupe */}
      <Tabs.Screen name="orders" options={{ href: null }} />
    </Tabs>
  );
}
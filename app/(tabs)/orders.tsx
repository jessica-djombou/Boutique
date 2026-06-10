import { Colors } from '@/constants/Colors';
import { Fonts } from '@/constants/Typography';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function OrdersScreen() {
  return (
    <SafeAreaView style={s.safe}>
      <View style={s.c}><Text style={s.t}>📦 Commandes</Text><Text style={s.sub}>Bientôt disponible</Text></View>
    </SafeAreaView>
  );
}
const s = StyleSheet.create({ safe:{flex:1,backgroundColor:Colors.white}, c:{flex:1,justifyContent:'center',alignItems:'center'}, t:{fontFamily:Fonts.bold,fontSize:22,color:Colors.black}, sub:{fontFamily:Fonts.regular,fontSize:15,color:Colors.gray,marginTop:8} });
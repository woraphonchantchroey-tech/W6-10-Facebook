import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Image, ScrollView} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useState } from 'react';
import { FontAwesome6 } from '@expo/vector-icons';
export default function App() {
    
  return (
    <SafeAreaView>
      <ScrollView>
    <View style={{flexDirection: 'row'}}>
      <View style={{}}>
      <Image source={{uri:"https://www.silpa-mag.com/wp-content/uploads/2025/05/481649577_1209955473832615_1467513491444853340_n.jpg"}} style={{width: 
        100,height:100,borderRadius:50}}/>
    </View>
    <View style={{gap:5}}>
      <Text style={{fontSize: 25}}>Woraphon Chantchroey</Text>
      <Text>1 เพื่อน 1 โพสต์ 1 </Text>
      <Text>ig:woraphon_title</Text>
    </View>
    
    </View>
    <View style={{gap:5}}>
      <Text style={{fontSize: 20}}>รายระเอียดส่วนตัว</Text>
      
       <Text><FontAwesome6 name='cake-candles' size='20'/>3 สิงหาคม 2009</Text>
      <Text style={{fontSize: 20}}>ข้อมูลติดต่อ</Text>
      <Text>ig: woraphon_title</Text>
      </View>
    
    <View style={{flexDirection: "row", flexWrap:  "wrap" ,gap:"5"}}>
      <Image source={{uri:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSSRR3cG99AY4Bzl-52SBbjPbvhRl8kl6LQMw&s"}} style={{width: 430,height:450}}/>
      <Image source={{uri:"https://s.isanook.com/sp/0/ud/323/1615161/isakddd2.jpg?ip/resize/w728/q80/jpg"}} style={{width: 430,height:450}}/>
      <Image source={{uri:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRtailViOMOLAE7Ld-1wfu9KjA1KVGf0tJmDw&s"}} style={{width: 430,height:450}}/>
      <Image source={{uri:"https://static.thairath.co.th/media/dFQROr7oWzulq5Fa6rPYr5nzDnvYjk7Bsm5cvH1Ll0zKeAUjW7Bop3vhHwAcU3HvpIL.jpg"}} style={{width: 430,height:450}}/>
      <Image source={{uri:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcToSfJe4H0_nsVgEV6rdSuYgq2l29PWggTFYQ&s"}} style={{width: 430,height:450}}/>
      <Image source={{uri:"https://static.thairath.co.th/media/dFQROr7oWzulq5Fa6rfbFiQRegArkmpvsJEU4XMVtsa2s2EQrJWYM2UjOMFCGLtYuCH.jpg"}} style={{width: 430,height:450}}/>
      <Image source={{uri:"https://static.thairath.co.th/media/dFQROr7oWzulq5Fa6rHBJgqQPCxkveShynmQHc3DUNAsUscdLlOrbMovofgxRelL1jw.jpg"}} style={{width: 430,height:450}}/>
      <Image source={{uri:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRsOQYhNjFvwhYa-o4TdBMpwU0XdFt7b0chTQ&s"}} style={{width: 430,height:450}}/>
      <Image source={{uri:"https://static.thairath.co.th/media/dFQROr7oWzulq5Fa6rV3zviHJMcV4hPcdPpbBLaB4lG35zU1UqRxaf42mDp2pUfpecU.jpg"}} style={{width: 430,height:450}}/>
      <Image source={{uri:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSoieC1tSnyAfyzXNyyeM0YtM0MPQwN6c0sPQ&s"}} style={{width: 430,height:450}}/>
      <Image source={{uri:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQauyVMo_1mBBbY3Avipj8gAVRtgV77VVrNyw&s"}} style={{width: 430,height:450}}/>
      <Image source={{uri:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQA8dDJCQvU0r0pNZDHbWPMfCpYYZZEo6ac5A&s"}} style={{width: 430,height:450}}/>
      
    </View>
    </ScrollView>
    </SafeAreaView>
    
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});

    
      

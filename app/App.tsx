import { FontAwesome6 } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useState } from 'react';
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Post } from './Post';
import PostData from "./post-date.json";



export default function App() {
  const [count, setCount] = useState(0)
  const [showText, setShowText] = useState(false)
    const[like, setLike] = useState(1)
  

  return (
    <SafeAreaView style={{padding:10, gap:10}}>
      <View style={{width:'100%', height: 100, backgroundColor:'red',borderRadius: 15}}>
        <Text style={{fontSize: 40, fontWeight: 'bold', padding: 20}}><FontAwesome6 name='facebook' size='50'/>Facebook</Text>
        
      </View>
      <TouchableOpacity 
                style={styles.facebook}
                onPress={() => router.push("/sero")}
                >
        <Text style={styles.facebook} ><FontAwesome6 name="magnifying-glass" size="18" color="white" /></Text>
       
    
                </TouchableOpacity>
       <TouchableOpacity 
                style={styles.facebook}
                onPress={() => router.push("/Fb")}
                >
        <Text style={styles.facebook} ><FontAwesome6 name="user" size="18" color="white" /></Text>
       
    
                </TouchableOpacity>
                
      
                
      <FlatList data={PostData} keyExtractor={(item) => item.id.toString()} renderItem={({item}) => (<Post name={item.name} caption={item.caption} profile_image={item.profile_image} Post_img={item.Post_img} />)}
      contentContainerStyle={{gap: 10}}/>
      
      {/* <Text>count : {count}</Text>
      <Button title='เพิ่ม' onPress={() => {setCount(count + 1)}}/>
      <Button title='Reset' onPress={() => {setCount(0)}}/>
      <Button title='ลบ' onPress={() => {setCount(count - 1)}}/>
      {showText && <Text>My name is Woraphon chanchnroey</Text>}
      <Button title='แสดงข้อความ' onPress={() => {setShowText(true)}}/>
      <Button title='ซ่อนข้อความ' onPress={() => {setShowText(false)}}/>
      <Button title='แสดง/ซ่อนข้อความ' onPress={() => {setShowText(!showText)}}/> */}

      {/* <PostCard/>
      <PostCard/>
      <PostCard/> */}
     
    </SafeAreaView>
  );
}

function PostCard(){
  return (
    <View style={{backgroundColor: "pink",padding:20,borderRadius:15}}>
      <Text style={{fontSize: 24, fontWeight: 700}}>Woraphon Chancharoey</Text>
      <Text>วิชาการพัฒนาแอปพลิเคชั่นสนุกจังเลยยยยย</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  facebook: {
    gap: 10,
    padding:10,
    color: "white",
    backgroundColor: "blue",
    fontSize: 15,
    width: "30%",
    justifyContent: "center",
    alignItems: "center",
    textAlign: "center"
    
    },
})
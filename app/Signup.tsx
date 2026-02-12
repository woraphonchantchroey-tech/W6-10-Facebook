import { router } from 'expo-router'
import { useEffect, useState } from 'react'
 import { View, Button, Text, TextInput, StyleSheet, TouchableOpacity } from 'react-native'

export default function Home(){
  const [username , setUsername] = useState("")
  const [savedUsername, setSavedUsername] = useState("")
 return (
      <View style={styles.container}>
        <Text style = {styles.textTitle} >สร้างบัญชีใหม่ {savedUsername}</Text>
        <TextInput
        style={styles.input}
        placeholder='ชื่อ'
        onChangeText={setUsername}
        />
        <TextInput
        style={styles.input}
        placeholder='นามสกุล'
        secureTextEntry
        onChangeText={setUsername}
        />
         <TextInput
        style={styles.input}
        placeholder='อีเมล'
        secureTextEntry
        onChangeText={setUsername}
        />
         <TextInput
        style={styles.input}
        placeholder='รหัสผ่าน'
        secureTextEntry
        onChangeText={setUsername}
        />

        <TouchableOpacity 
        style={styles.Texttg}
        onPress={() => router.push("/App")}
        >
        <Text style={styles.Textte} >สมัครสมาชิก</Text>
            
        </TouchableOpacity>
        
        <TouchableOpacity 
        onPress={() => router.push("/")}>
        <Text style={styles.on}>กลับสู่หน้าหลัก</Text>
        </TouchableOpacity>
      </View>   
    )
}
const styles = StyleSheet.create({
  input: {
    borderWidth : 0.5,
    width: "80%",
    gap: 10,
    padding: 10
  },
  textTitle : {
    fontSize: 40,
    fontWeight: "700",
    color: 'blue'
  },
  container : {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 10,
     },
      Textt: {
    gap: 10,
    padding: 10,
    color: "blue"
  },
  facebook: {
    gap: 10,
    padding: 10,
    color: "white",
    backgroundColor: "blue",
    fontSize: 15,
    width: "80%",
    justifyContent: "center",
    alignItems: "center",
    textAlign: "center"
    
    },
    Texttg: {
    backgroundColor: "#42B72A",
    padding: 14,
    borderRadius: 6,
    alignItems: "center"
    
    },
    Textte: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",

  },
  on : {
    color: "blue"
     },
  
 
})

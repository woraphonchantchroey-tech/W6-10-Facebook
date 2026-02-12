import { router } from 'expo-router'
import { useEffect, useState } from 'react'
import { View, Button, Text, TextInput, StyleSheet, TouchableOpacity } from 'react-native'
import AsyncStorage from'@react-native-async-storage/async-storage'

export default function Home(){
  const [username , setUsername] = useState("")
  const [savedUsername, setSavedUsername] = useState("")

  useEffect(() => {
    loadUsername()
  }, [])

  async function saveUsername() {
    await AsyncStorage.setItem('username', username)
    setSavedUsername(username)
    setUsername('')
    }

    async function loadUsername(){
      const value = await AsyncStorage.getItem('username')
      setSavedUsername(value!.toString())
    }

    async function removeUsername(){
      await AsyncStorage.removeItem('username')
      setSavedUsername('')
    }
 return (
      <View style={styles.container}>
        <Text style = {styles.textTitle} >facebook {savedUsername}</Text>
        <TextInput
        style={styles.input}
        placeholder='อีเมลหรือเบอร์โทรศัพท์'
        onChangeText={setUsername}
        />
        <TextInput
        style={styles.input}
        placeholder='รหัสผ่าน'
        secureTextEntry
        onChangeText={setUsername}
        />

        <TouchableOpacity 
        style={styles.facebook}
        onPress={() => router.push("/App")}
        >
        <Text style={styles.facebook} >เข้าสู่ระบบ</Text>
            
        </TouchableOpacity>

        <Text style={styles.Textt}> ลืมรหัสผ่านใช่มั้ย?</Text>
        
        <TouchableOpacity 
        style={styles.Texttg}
        onPress={() => router.push("/Signup")}
        >
        <Text style={styles.Textte} 
        >สร้างบัญชีใหม่</Text>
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

  }
  
 
})




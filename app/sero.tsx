 import AsyncStorage from '@react-native-async-storage/async-storage'
 import { useEffect, useState } from 'react'
 import { View, Button, Text, TextInput, StyleSheet, FlatList, TouchableOpacity } from 'react-native'

export default function Fruit(){
    const [fruit, setFruit] = useState("")
    const [allFruit, setAllFruit]= useState<string[]>([])

    useEffect(() => {
        loadFruit()

    }, [])

    async function addFruit(){
        if (!fruit) return

        const newFruit = [...allFruit, fruit]
        setAllFruit(newFruit)
        await AsyncStorage.setItem('allFruit', JSON.stringify(newFruit))
        setFruit('')
    }
        
    async function loadFruit(){
        const data = await AsyncStorage.getItem('allFruit')
        setAllFruit(data ? JSON.parse(data) : [])
    }

    async function clearFruit(){
        await AsyncStorage.removeItem('allFruti')
        setAllFruit([])
    }
        
    async function removeFruit(index : number){
        const newFruit = allFruit.filter((_, i) => i != index)
        setAllFruit(newFruit)
        await AsyncStorage.setItem('allFruit', JSON.stringify(newFruit))
    }
    return (
        <View style={styles.container}>
            <View style = {{
                width : "80%",
                flexDirection: 'row',
                marginTop: 20,
                alignItems: 'center'
                 }}>
                <TextInput
                style={styles.input}
                value={fruit}
                placeholder='ค้นหา'
                onChangeText={setFruit}
                />
                <TouchableOpacity style={{
                    backgroundColor: "red",
                    flex: 1,
                    padding : 10,
                    margin : 6
                }} onPress={addFruit} >
                    <Text style={{textAlign : "center"}}>เพิ่ม</Text>
                </TouchableOpacity>
            </View>
            <TouchableOpacity onPress={clearFruit}>
                <Text style={{color: 'red'}}>ล้างข้อมูล</Text>
            </TouchableOpacity>

            <FlatList
            data={allFruit}
            keyExtractor={(_, index) => index.toString()}
            renderItem={({item, index}) => (
              <View style={{
                flexDirection: 'row',
                backgroundColor : 'gray',
                padding : 15,
                gap :  10,
                alignItems: 'center'
              }}>

                <Text>
                    {index} - {item}

                </Text>
                <TouchableOpacity style={{
                    backgroundColor: 'red',
                    padding: 5
                }} onPress={() => removeFruit(index)}>
                    <Text style={{color: 'white'}}>ลบ</Text>

                </TouchableOpacity>

              </View>


            )}
            />
        </View>
    )                         
}
const styles = StyleSheet.create({
  input: {
    borderWidth : 1,
    width: "80%"
  },
  textTitle : {
    fontSize: 18,
    fontWeight: "700"
  },
  container : {
    flex: 1,
    justifyContent: "flex-end",
    alignItems: "flex-end",
    gap: 10,
    borderWidth : 2,
    width: "100%",
    
    
  }
})
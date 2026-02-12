import { StyleSheet, Text, View, Image } from 'react-native';
import { useState } from 'react';
import { FontAwesome6 } from '@expo/vector-icons';
type PostProps = {
    name : string,
    caption : string,
    profile_image : string,
    Post_img : string
    

       
}

export function Post({name, caption, profile_image, Post_img } : PostProps) {

    const[like, setLike] = useState(1)
    const[comment, setcomment] = useState(1)
    const[share, setshare] = useState(1)
   return (
        <View style={{ backgroundColor: "grey", padding: 20, borderRadius: 15 }}>
            <View style={{flexDirection : 'row', alignItems :'center', gap:15,marginTop:8}}>
             <Image source={{uri : `${Post_img}`}} style={{width: 100, height:100, borderRadius:50 }}/>
             <Text style={{ fontSize: 24, fontWeight: 700 }}>{name}</Text>   
            </View>
            
            <Image source={{uri : `${profile_image}`}} style={{width: 360, height:360}}/>
            <Text>{caption}</Text>
            <Text>like : {like}</Text>
            <View style={{flexDirection: "row", alignItems: "center", gap: 15, marginTop: 8}}>
            <Text ><FontAwesome6 name="thumbs-up" size="18" color="white" onPress={() => {setLike(like + 1)}}/></Text>
            <Text>{like}</Text>
            <Text ><FontAwesome6 name="comment" size="18" color="white" onPress={() => {setLike(comment + 1)}}/></Text>
            <Text>{comment}</Text>
            <Text ><FontAwesome6 name="share" size="18" color="white" onPress={() => {setLike(share + 1)}}/></Text>
            <Text>{share}</Text>
            </View>
            
            
        </View>
    );
}
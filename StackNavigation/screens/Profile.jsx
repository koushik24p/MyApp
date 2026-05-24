import { StyleSheet, Text, View, Button } from 'react-native'
import React from 'react'

const Profile = ({ navigation, route }) => {

  const{id, name}= route.params

  return (
    <View style={{width:"100%", height:"100%",alignItems:"center", justifyContent:"center" }} >
      <Text style={styles.text}>Profile</Text>

      <Text style={styles.text}> id:{id}, name:{name} </Text>

       <Button title="Search" onPress={()=> navigation.navigate("Search") } />
    </View>
  )
}

export default Profile

const styles = StyleSheet.create({

  text: { fontSize:20, 
    fontWeight:"500", 
    padding:10
  }
})
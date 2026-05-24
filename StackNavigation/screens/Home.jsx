import { StyleSheet, Text, View, Button } from 'react-native'
import React from 'react'
import Profile from './Profile'


const Home = ({ navigation }) => {

   return (
    <View style={{width:"100%", height:"100%", alignItems:"center", justifyContent:"center" }}>
      <Text style={styles.text}>Home</Text>
      
      <Button title="profile" onPress={()=> navigation.navigate("Profile", {id:1, name:" Holi"}) } />
    </View>
  )

}

export default Home

const styles = StyleSheet.create({
  text:
  { 
    fontSize:20, 
    fontWeight:"500", 
    padding:10
  }
})
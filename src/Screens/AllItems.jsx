import { StyleSheet, Text, View, FlatList  } from 'react-native'
import React from 'react'


const AllItems = ({data}) => {
  return (
    <View>
        <View style={styles.headingContainer}>
      <Text style={styles.headingText}>Items</Text>
      <Text style={styles.headingText}>Quantity</Text>
      </View>
      <FlatList 
      data={data}
      keyExtractor={(item)=> item.id}
      renderItem={({item})=>(
      <View style={[styles.itemContainer, {backgroundColor:item.stock<20 ? "#FFCCCC":"rgb(207, 246, 191)"} ]}>
          <Text style={styles.itemsText}>{item.name}</Text>
      <Text style={styles.itemsText}>{item.stock}</Text>
      </View>
      
    )}
    
    contentContainerStyle={{gap:10}}
    
      />
    </View>
  )
}

export default AllItems

const styles = StyleSheet.create({
    headingText:{
        fontSize:22,
        fontWeight:"bold"
    },
    headingContainer:{
        flexDirection:"row",
        justifyContent:"space-between",
        paddingVertical:10
        
    },
    itemContainer:{
       flexDirection:"row",
       justifyContent:"space-between",
       paddingVertical:7,
       borderRadius:5

       
    },
    itemsText:{
        fontSize:18,
        fontWeight:"bold",
    }
})
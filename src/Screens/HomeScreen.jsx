import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import AllItems from './AllItems'
import CreateScreen from './CreateScreen'



const HomeScreen = () => {
  const [view, setview] = useState(0);

  const [data, setdata] = useState([ 
    { id:1, name:"Wheat", stock:5, unit:"kg"}, 
    { id:2, name:"Rice", stock:10, unit:"kg"}, 
    { id:3, name:"Ragi", stock:25, unit:"kg"}, 
    { id:4, name:"Basmati rice", stock:15, unit:"kg"}, 
    { id:5, name:"Pulse", stock:30, unit:"kg"}, 
    { id:6, name:"Corn", stock:43, unit:"kg"}, 
    
]);
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Dashboard</Text>

      <View style={styles.buttonContainer}>
        <Pressable style={[styles.button, view===0 ? {backgroundColor:"hsl(132, 72%, 67%)"}: null]} onPress={() => setview(0)}>
          <Text style={[styles.buttonText, view===0 ? {color:"black"}: null]}>All Items</Text>
        </Pressable>
        <Pressable style={[styles.button, view===1 ? {backgroundColor:"hsl(132, 72%, 67%)"}: null]} onPress={() => setview(1)}>
          <Text style={[styles.buttonText, view===1 ? {color:"black"}: null]}>LowStock</Text>
        </Pressable>
        <Pressable style={[styles.button, view===2 ? {backgroundColor:"hsl(132, 72%, 67%)"}: null]} onPress={() => setview(2)}>
          <Text style={[styles.buttonText, view===2 ? {color:"black"}: null]}>Create Items</Text>
        </Pressable>
      </View>

      {view===0 && <AllItems data={data} />}
      {view===1 && <AllItems data={data.filter((item)=> item.stock<20)} />}
      {view===2 && <CreateScreen data={data} setdata={setdata}/>}
    </View>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    width: '100%',
    height: '100%',
    padding: '5%',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 25,
  },
  buttonContainer: {
    flexDirection: 'row',
    gap: 8,
  },
  button: {
    paddingHorizontal: 15,
    paddingVertical: 7,
    borderRadius: 20,
    borderWidth: 3,
    borderColor: 'green',
    marginVertical:15
  },
  buttonText: {
    fontWeight: '500',
    color: 'green',
    fontSize: 16,
  },
});

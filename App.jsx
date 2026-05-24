// import { StyleSheet, Text, Image, Pressable } from 'react-native';
// import React from 'react';
// import { SafeAreaView } from 'react-native-safe-area-context';

// const App = () => {
//   return (
//     <SafeAreaView style={styles.container}>
//       <Text style={styles.text}>Hello Pumpkin</Text>

//       <Image
//         style={{ width: 300, height: 300 }}
//         source={{
//           uri: 'https://wallpapers-clan.com/wp-content/uploads/2025/06/fairy-tail-natsu-lucy-romantic-wallpaper-preview.jpg',
//         }}
//       />

//       <Pressable style={styles.button}>
//         <Text style={styles.btnText}>Press Bro</Text>
//       </Pressable>
//     </SafeAreaView>
//   );
// };

// export default App;

// const styles = StyleSheet.create({
//   container: {
//     width: '100%',
//     height: '100%',
//     backgroundColor: 'black',
//     padding:20,
//     gap:20
//   },

//   text: {
//     color: 'white',
//     fontSize: 18,
//     fontWeight: 'bold',
//     marginBottom:10
//   },

//   button: {
//     padding: 10,
//     width: 130,
//     backgroundColor: 'orange',
//     justifyContent: 'center',
//     alignItems: 'center',
//     borderRadius: 20,
//     borderWidth:5,
//     borderTopColor:"yellow",
//     borderEndColor:"red",
//     borderStartColor:"blue",
//     borderBottomColor:"green",
//     marginTop:10
//   },

//   btnText: {
//     color: "black",
//     fontWeight: '500',
//     fontSize: 20,
//   },
// });

// import { ScrollView, StyleSheet, Text, View } from 'react-native';
// import React from 'react';

// const App = () => {
//   return (
//     <ScrollView contentContainerStyle={styles.container}>
//       <View style={styles.box1}/>
//       <View style={styles.box2}/>
//       <View style={styles.box3}/>
//       <View style={styles.box1}/>
//       <View style={styles.box2}/>
//       <View style={styles.box3}/>
//       <View style={styles.box1}/>
//       <View style={styles.box2}/>
//       <View style={styles.box3}/>
//       <View style={styles.box1}/>
//       <View style={styles.box2}/>
//       <View style={styles.box3}/>

//       <Text>App</Text>
//     </ScrollView>
//   );
// };

// export default App;

// const styles = StyleSheet.create({

//   container: {
//     flex: 1,
//     backgroundColor: 'black',
//      flexDirection:"column",
//     justifyContent:"center",
//     alignItems:"center"
//   },
//   box1:{
//     width:"20%",
//     height:"15%",
//     backgroundColor:"blue"

//   },
//   box2:{
//     width:"20%",
//     height:"15%",
//     backgroundColor:"yellow"
//   },
//   box3:{
//     width:"20%",
//     height:"15%",
//     backgroundColor:"green"
//   }
// });

// import { StyleSheet, Text, View, Image, FlatList } from 'react-native';
// import React from 'react';

// const dummy = [
//   {
//     id: 1,
//     name: 'pumpkin',
//     image:
//       'https://wallpapers-clan.com/wp-content/uploads/2025/06/fairy-tail-natsu-lucy-romantic-wallpaper-preview.jpg',
//   },
//   {
//     id: 2,
//     name: 'pumpki',
//     image:
//       'https://wallpapers-clan.com/wp-content/uploads/2025/06/fairy-tail-natsu-lucy-romantic-wallpaper-preview.jpg',
//   },
//   {
//     id: 3,
//     name: 'pumpk',
//     image:
//       'https://wallpapers-clan.com/wp-content/uploads/2025/06/fairy-tail-natsu-lucy-romantic-wallpaper-preview.jpg',
//   },
//   {
//     id: 4,
//     name: 'pump',
//     image:
//       'https://wallpapers-clan.com/wp-content/uploads/2025/06/fairy-tail-natsu-lucy-romantic-wallpaper-preview.jpg',
//   },
//   {
//     id: 5,
//     name: 'pum',
//     image:
//       'https://wallpapers-clan.com/wp-content/uploads/2025/06/fairy-tail-natsu-lucy-romantic-wallpaper-preview.jpg',
//   },
//   {
//     id: 6,
//     name: 'pu',
//     image:
//       'https://wallpapers-clan.com/wp-content/uploads/2025/06/fairy-tail-natsu-lucy-romantic-wallpaper-preview.jpg',
//   },
//   {
//     id: 7,
//     name: 'p',
//     image:
//       'https://wallpapers-clan.com/wp-content/uploads/2025/06/fairy-tail-natsu-lucy-romantic-wallpaper-preview.jpg',
//   },
//   {
//     id: 8,
//     name: 'umpkin',
//     image:
//       'https://wallpapers-clan.com/wp-content/uploads/2025/06/fairy-tail-natsu-lucy-romantic-wallpaper-preview.jpg',
//   },
//   {
//     id: 9,
//     name: 'mpkin',
//     image:
//       'https://wallpapers-clan.com/wp-content/uploads/2025/06/fairy-tail-natsu-lucy-romantic-wallpaper-preview.jpg',
//   },
//   {
//     id: 10,
//     name: 'pkin',
//     image:
//       'https://wallpapers-clan.com/wp-content/uploads/2025/06/fairy-tail-natsu-lucy-romantic-wallpaper-preview.jpg',
//   },
//   {
//     id: 11,
//     name: 'pkin',
//     image:
//       'https://wallpapers-clan.com/wp-content/uploads/2025/06/fairy-tail-natsu-lucy-romantic-wallpaper-preview.jpg',
//   },
//   {
//     id: 12,
//     name: 'pkin',
//     image:
//       'https://wallpapers-clan.com/wp-content/uploads/2025/06/fairy-tail-natsu-lucy-romantic-wallpaper-preview.jpg',
//   },
//   {
//     id: 13,
//     name: 'pkin',
//     image:
//       'https://wallpapers-clan.com/wp-content/uploads/2025/06/fairy-tail-natsu-lucy-romantic-wallpaper-preview.jpg',
//   },
//   {
//     id: 14,
//     name: 'pkin',
//     image:
//       'https://wallpapers-clan.com/wp-content/uploads/2025/06/fairy-tail-natsu-lucy-romantic-wallpaper-preview.jpg',
//   },
//   {
//     id: 15,
//     name: 'pkin',
//     image:
//       'https://wallpapers-clan.com/wp-content/uploads/2025/06/fairy-tail-natsu-lucy-romantic-wallpaper-preview.jpg',
//   },
//   {
//     id: 16,
//     name: 'pkin',
//     image:
//       'https://wallpapers-clan.com/wp-content/uploads/2025/06/fairy-tail-natsu-lucy-romantic-wallpaper-preview.jpg',
//   },
//   {
//     id: 17,
//     name: 'pkin',
//     image:
//       'https://wallpapers-clan.com/wp-content/uploads/2025/06/fairy-tail-natsu-lucy-romantic-wallpaper-preview.jpg',
//   },
// ];

// const App = () => {
//   return (
//     <View style={styles.container}>
//       <FlatList
//         data={dummy}
//         renderItem={({ item }) => (
//           <View style={styles.card}>
//             <Image
//               style={{ width: 35, height: 35, borderRadius: 20 }}
//               source={{
//                 uri: 'https://wallpapers-clan.com/wp-content/uploads/2025/06/fairy-tail-natsu-lucy-romantic-wallpaper-preview.jpg',
//               }}
//             />

//             <Text style={{ fontWeight: 'bold', fontSize: 12 }}>Natsu</Text>
//           </View>
//         )}
//         key={item => item.id}
//         ItemSeparatorComponent={<View style={{ height: 30 }} />}
//         numColumns={2}
//         columnWrapperStyle={{gap:30}}
//       />
//     </View>
//   );
// };

// export default App;

// const styles = StyleSheet.create({
//   container: {
//     width: '100%',
//     height: '100%',
//     paddingHorizontal: 15,
//     paddingVertical: 35,
//     backgroundColor: 'grey',
//   },

//   card: {
//     width: 80,
//     height: 80,
//     backgroundColor: 'white',
//     padding: 10,
//     alignItems: 'center',
//     borderRadius: 10,
//   },
// });

// import { StyleSheet, Text, TextInput, View, Button } from 'react-native';
// import { useState } from 'react';

// const App = () => {
//   const [text, settext] = useState('');

//   const [submitButton, setsubmitButton] = useState('');

//   const handleSubmitButton = () => {
//     setsubmitButton(text)
//     settext('')
//   };

//   return (
//     <View style={styles.container}>
//       <Text style={styles.title}>Hello Pumpkin</Text>

//       <TextInput
//         placeholder="Enter the text here:"
//         style={styles.textinput}
//         value={text}
//         onChangeText={ settext}
//       />

//       <Button title="submit" onPress={handleSubmitButton}></Button>
//       {submitButton?(<Text style={{ fontSize: 18 }}>Result:{submitButton}</Text>):null}
//     </View>
//   );
// };

// export default App;

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     alignItems: 'center',
//     justifyContent: 'center',
//     gap: 10,
//     padding: 20,
//   },

//   title: {
//     fontWeight: 40,
//     fontSize: 20,
//   },

//   textinput: {
//     width: '100%',
//     fontSize: 20,
//     fontWeight: 'bold',
//     borderWidth: 5,
//     borderRadius: 20,
//     backgroundColor: 'grey',
//   },
// });

// import { StyleSheet } from 'react-native';
// import React from 'react';
// import Home from './StackNavigation/screens/Home';
// import Profile from './StackNavigation/screens/Profile';
// import Search from './StackNavigation/screens/Search';
// import { createNativeStackNavigator } from '@react-navigation/native-stack';
// import { NavigationContainer } from '@react-navigation/native';
// import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
// import AntDesign from 'react-native-vector-icons/AntDesign';
// import Feather from 'react-native-vector-icons/Feather';

// // const Stack = createNativeStackNavigator();
// const Tab = createBottomTabNavigator();

// function TabNavigator() {
//   return (
//     <Tab.Navigator
//       screenOptions={{
//         tabBarActiveTintColor: 'green',
//         tabBarInactiveTintColor: 'purple',
//         tabBarLabelStyle: { fontSize: 15 },
//         tabBarStyle: { height: 80 },
//       }}
//     >
//       <Tab.Screen
//         name="Home"
//         component={Home}
//         options={{
//           tabBarIcon: ({ color }) => (
//             <AntDesign name="home" size={25} color={color} />
//           ),
//         }}
//       />

//       <Tab.Screen
//         name="Profile"
//         component={Profile}
//         options={{
//           tabBarIcon: ({ color}) => (
//             <Feather name="user" size={25} color={color} />
//           ),
//         }}
//       />

//       <Tab.Screen
//         name="Search"
//         component={Search}
//         options={{
//           tabBarIcon: ({ color }) => (
//             <Feather name="search" size={25} color={color} />
//           ),
//         }}
//       />
//     </Tab.Navigator>
//   );
// }

// const StackNavigator = () => {
//   return (
//     <Stack.Navigator initialRouteName="Home">
//       <Stack.Screen
//         name="Profile"
//         component={Profile}
//         options={{ headerStyle: { backgroundColor: 'orange' } }}
//       />
//       <Stack.Screen
//         name="Home"
//         component={Home}
//         options={{ headerStyle: { backgroundColor: 'blue' } }}
//       />
//       <Stack.Screen name="Search" component={Search} />
//     </Stack.Navigator>
//   );
// };

// const App = () => {
//   return (
//     <NavigationContainer>
//       {/* <StackNavigator /> */}
//       <TabNavigator />
//     </NavigationContainer>
//   );
// };

// export default App;

// const styles = StyleSheet.create({});


import { StyleSheet, Text, View } from 'react-native'
import HomeScreen from './src/Screens/HomeScreen'

const App = () => {
  return (
    <View>
      <HomeScreen/>
    </View>
  )
}

export default App

const styles = StyleSheet.create({})
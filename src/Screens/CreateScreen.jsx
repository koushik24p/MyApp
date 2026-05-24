import { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  Pressable,
  FlatList,
} from 'react-native';

const CreateScreen = ({ data, setdata }) => {
  const [itemName, setitemName] = useState('');
  const [stockAmount, setstockAmount] = useState('');
  const [isEdit, setisEdit] = useState(false);
  const [editItemId, seteditItemId] = useState(null);

  const addItemHandler = () => {
    const newItem = {
      id: Date.now(),
      name: itemName,
      stock: stockAmount,
    };
    setdata([...data, newItem]);
    setitemName('');
    setstockAmount('');
    setisEdit(false)
  };

  const deleteHandler = id => {
    setdata(data.filter(item => item.id !== id));
  };

  const editItemHandler = item => {
    setisEdit(true)
    setitemName(item.name);
    seteditItemId(item.id)
  };

  const updateItemHandler= () =>{
    setdata(data.map((item) => (
        item.id === editItemId ? {...item, name: itemName, stock: stockAmount} : item
    ))) 
  }

  return (
    <View style={styles.container}>
      <TextInput
        placeholder=" Enter the name of item..."
        placeholderTextColor={'black'}
        style={styles.input}
        value={itemName}
        onChangeText={item => setitemName(item)}
      />
      <TextInput
        placeholder=" Enter stock amount..."
        placeholderTextColor={'black'}
        style={styles.input}
        value={stockAmount}
        onChangeText={item => setstockAmount(item)}
      />
      <Pressable style={styles.button} onPress={() => isEdit? updateItemHandler(): addItemHandler()}>
        <Text style={styles.buttonText}>{ isEdit? "Edit Item": "Add Item"}</Text>
      </Pressable>

      <View>
        <View style={styles.headingContainer}>
          <Text style={styles.headingText}>All Items in the Stock</Text>
        </View>
        <FlatList
          data={data}
          keyExtractor={item => item.id}
          renderItem={({ item }) => (
            <View
              style={[
                styles.itemContainer,
                {
                  backgroundColor:
                    item.stock < 20 ? '#FFCCCC' : 'rgb(207, 246, 191)',
                },
              ]}
            >
              <Text style={styles.itemsText}>{item.name}</Text>

              <View style={{ flexDirection: 'row', gap: 20 }}>
                <Text style={styles.itemsText}>{item.stock}</Text>
                <Pressable>
                  <Text
                    style={styles.itemsText}
                    onPress={() => editItemHandler(item)}
                  >
                    Edit
                  </Text>
                </Pressable>

                <Pressable>
                  '
                  <Text
                    style={styles.itemsText}
                    onPress={() => deleteHandler(item.id)}
                  >
                    Delete
                  </Text>
                </Pressable>
              </View>
            </View>
          )}
          contentContainerStyle={{ gap: 10 }}
        />
      </View>
    </View>
  );
};

export default CreateScreen;

const styles = StyleSheet.create({
  container: {
    gap: 20,
  },
  input: {
    fontSize: 20,
    fontWeight: 500,
    borderWidth: 2,
    borderColor: 'green',
    borderRadius: 20,
    paddingHorizontal: 10,
  },
  button: {
    backgroundColor: 'rgb(86, 63, 163)',
    borderRadius: 20,
    paddingVertical: 10,
    paddingHorizontal: 20,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
  },
  buttonText: {
    fontSize: 18,
    fontWeight: '700',
  },
  headingText: {
    fontSize: 22,
    fontWeight: 'bold',
  },
  headingContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 10,
  },
  itemContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 7,
    borderRadius: 5,
  },
  itemsText: {
    fontSize: 18,
    fontWeight: 'bold',
  },
});

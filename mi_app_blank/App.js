import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import {useState} from 'react';

export default function App() {
  const [value, setValue] = useState('');
  const [result, setResult] = useState(0);

  function multi2() {
    return Number(value) * 3.1416;
  }

  function manejar2(text){
    setValue(text);

    const numero = Number(text);
    if(!isNaN(numero)){
      setResult(numero*2);
    }else{
      setResult(0);
    };
  }

  return (
    <View style={styles.container}>
      <Text style={styles.text}>Ingrese un valor</Text>
      <StatusBar style="auto" />
      <TextInput
        style={styles.input}
        placeholder="valor a multiplicar por 3.1416"
        value={value}
        //onChangeText={setValue}
        onChangeText={manejar2}
      />
      {/*<Text>{multi2()}</Text>*/}
      <Text>{result}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#c75454',
    alignItems: 'center',
    justifyContent: 'center',
  },

  text:{
    color: '#fff',
  },
  input: {
    height: 40,
    width: 200,
    borderColor: 'gray',
    borderWidth: 1,
    marginTop: 10,
  }
});

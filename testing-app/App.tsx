import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function App() {
  const [count, setCount] = useState(0);

  return (
    <View style={styles.container}>
      <Text style={styles.text}>Aplicación de contador!</Text>
      <Text style={styles.textHuge}>Count: {count}</Text>

      {/* <Pressable 
        onPress={() => setCount(count + 1)}
        onLongPress={()=>setCount(0)}
        >
        <Text style={styles.text2}>Incrementar</Text>
      </Pressable> */}  
       
      {/* Comentario */}

      <TouchableOpacity 
        onPress={() => setCount(count - 1)}
        onLongPress={()=>setCount(0)}
        >
        <Text style={styles.text2}>Decrementar</Text>
      </TouchableOpacity>

      <StatusBar style="light" />
    </View>
  );
}

const styles = StyleSheet.create({
  text:{
    color: '#db3a3a',
    fontSize: 60,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  container: {
    flex: 1,
    backgroundColor: '#392da5',
    color: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  textHuge: {
    color: '#ffffff',
    fontSize: 48,
    fontWeight: 'bold',
    marginTop: 20,
  },
  text2:{
    color: '#40cf47',
    fontSize: 30,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  }
});

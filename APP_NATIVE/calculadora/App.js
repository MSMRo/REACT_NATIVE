import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import {App2} from './src/app/index.js';
import {Cal} from "./src/app/cal.js";

export default function App() {
  return (
    <View style={styles.container}>
      <App2/>
      <Cal/>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#439c37',
    alignItems: 'center',
    justifyContent: 'center',
  },
});

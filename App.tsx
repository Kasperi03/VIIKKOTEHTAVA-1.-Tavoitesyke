import { useState } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';

export default function App() {
  const [age,setage] =useState('');
  const [lower,setlower] =useState(0);
  const [upper,setupper] =useState(0);

  function change(text: string){
    setage(text);
    const age = Number(text.replace(',','.'))
    setlower((220 - age) * 0.65);
    setupper((220 - age) * 0.85);
  }

  return (
    <View style={styles.container}>
      <Text style={styles.other}>Heart Rate Limits Calculator</Text>
      <Text style={styles.field}> Enter your age:</Text>
      <TextInput style={styles.box} value={age} onChangeText={text => change(text)} keyboardType='number-pad'/>
      <Text style={styles.field}>Lower Limit: {lower.toFixed(2)} bpm</Text>
      <Text style={styles.field}>Upper Limit: {upper.toFixed(2)} bpm</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 8,
    marginTop: 34,
  },
  other: {
    fontSize: 24,
    marginTop: 12,
    fontWeight: 'bold',
  },
  field:{
    fontSize: 16,
    marginTop: 12,
  },
  box: {
    height: 50,
    width: 80,
    outlineWidth: 3,
    fontSize: 24,
    marginTop: 12,
  }
});
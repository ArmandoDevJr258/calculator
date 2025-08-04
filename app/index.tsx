import { Image } from 'expo-image';
import { StyleSheet, View, Text, TouchableOpacity, TextInput } from 'react-native';
import React, { useState } from 'react';

export default function HomeScreen() {
  const [expression, setExpression] = useState('');

 const handlePress = (value: string): void =>  {
    if (value === 'CE') {
      setExpression('');
    } else if (value === '=') {
      try {
        const formatted = expression.replace(/x/g, '*');
        const result = eval(formatted);
        setExpression(result.toString());
      } catch {
        setExpression('Error');
      }
    } else {
      setExpression((prev) => prev + value);
    }
  };

  return (
    <View style={styles.app}>
      <View style={styles.Resultwrapper} />
      <TextInput style={styles.inputresults} value={expression} editable={false} />
      <View style={styles.Btnwrap}>

        <TouchableOpacity style={styles.btn} onPress={() => handlePress('CE')}><Text style={styles.text}>CE</Text></TouchableOpacity>
        <TouchableOpacity style={styles.btn} onPress={() => handlePress('%')}><Text style={styles.text}>%</Text></TouchableOpacity>
        <TouchableOpacity style={styles.btn} onPress={() => handlePress('.')}><Text style={styles.text}>.</Text></TouchableOpacity>
        <TouchableOpacity style={styles.btn} onPress={() => handlePress('+')}><Text style={styles.text}>+</Text></TouchableOpacity>
        <TouchableOpacity style={styles.btn} onPress={() => handlePress('9')}><Text style={styles.text}>9</Text></TouchableOpacity>
        <TouchableOpacity style={styles.btn} onPress={() => handlePress('8')}><Text style={styles.text}>8</Text></TouchableOpacity>
        <TouchableOpacity style={styles.btn} onPress={() => handlePress('7')}><Text style={styles.text}>7</Text></TouchableOpacity>
        <TouchableOpacity style={styles.btn} onPress={() => handlePress('-')}><Text style={styles.text}>-</Text></TouchableOpacity>
        <TouchableOpacity style={styles.btn} onPress={() => handlePress('6')}><Text style={styles.text}>6</Text></TouchableOpacity>
        <TouchableOpacity style={styles.btn} onPress={() => handlePress('5')}><Text style={styles.text}>5</Text></TouchableOpacity>
        <TouchableOpacity style={styles.btn} onPress={() => handlePress('4')}><Text style={styles.text}>4</Text></TouchableOpacity>
        <TouchableOpacity style={styles.btn} onPress={() => handlePress('x')}><Text style={styles.text}>x</Text></TouchableOpacity>
        <TouchableOpacity style={styles.btn} onPress={() => handlePress('3')}><Text style={styles.text}>3</Text></TouchableOpacity>
        <TouchableOpacity style={styles.btn} onPress={() => handlePress('2')}><Text style={styles.text}>2</Text></TouchableOpacity>
        <TouchableOpacity style={styles.btn} onPress={() => handlePress('1')}><Text style={styles.text}>1</Text></TouchableOpacity>
        <TouchableOpacity style={styles.btn} onPress={() => handlePress('/')}><Text style={styles.text}>/</Text></TouchableOpacity>
        <View style={styles.buttonRow}>
          <TouchableOpacity style={styles.bbtn} onPress={() => handlePress('0')}><Text style={styles.text}>0</Text></TouchableOpacity>
          <TouchableOpacity style={styles.bbtn} onPress={() => handlePress('=')}><Text style={styles.text}>=</Text></TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  app: {
    flex: 1,
    backgroundColor: '#0D1B2A',
  },
  Resultwrapper: {
    flex: 1,
    justifyContent: 'flex-end',
    padding: 10,
  },
  inputresults: {
    width: '100%',
    height: 80,
    fontSize: 36,
    color: 'white',
    textAlign: 'right',
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
    padding:30
  },
  Btnwrap: {
    width: '100%',
    backgroundColor: 'gray',
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: 10,
  },
  btn: {
    width: 69,
    height: 69,
    backgroundColor: 'white',
    margin: 10,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    fontSize: 30,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  buttonRow: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 10,
    marginTop: 10,
  },
  bbtn: {
    flex: 1,
    height: 69,
    backgroundColor: 'white',
    marginHorizontal: 5,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

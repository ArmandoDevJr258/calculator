import { Image } from 'expo-image';
import { StyleSheet, View, Text, TouchableOpacity, TextInput } from 'react-native';
import React, { useState } from 'react';

export default function HomeScreen() {
   const [expression, setExpression] = useState<string>('');

  const handlePress = (value: string): void => {
    if (value === 'CE') {
      setExpression('');
    } else if (value === '=') {
      try {
        const formatted = expression.replace(/x/g, '*');
        // Using eval is simple but unsafe; consider a math parser for production
        // eslint-disable-next-line no-eval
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
      <TextInput  style={styles.inputresults}
  value={expression}
  editable={false}
  multiline={true}          // Allow multiple lines
  scrollEnabled={true}      // Enable scrolling when content overflows
  textAlignVertical="bottom"/>
      <View style={styles.Btnwrap}>
        {['CE', '%', '.', '+', '9', '8', '7', '-', '6', '5', '4', 'x', '3', '2', '1', '/'].map((item) => (
          <TouchableOpacity key={item} style={styles.btn} onPress={() => handlePress(item)}>
            <Text style={styles.text}>{item}</Text>
          </TouchableOpacity>
        ))}

        <View style={styles.buttonRow}>
          <TouchableOpacity style={styles.bbtn} onPress={() => handlePress('0')}>
            <Text style={styles.text}>0</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.bbtn} onPress={() => handlePress('=')}>
            <Text style={styles.text}>=</Text>
          </TouchableOpacity>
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
  height: 280,          // increase height so multiple lines can show
  fontSize: 36,
  color: 'white',
  textAlign: 'right',
  borderBottomWidth: 1,
  borderBottomColor: '#ccc',
  paddingHorizontal: 20,
  paddingVertical: 10,
  // add lineHeight to space lines if needed
  lineHeight: 40,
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

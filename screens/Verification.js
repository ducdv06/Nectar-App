import React from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, SafeAreaView } from 'react-native';

export default function Number({ navigation }) {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Enter your mobile number</Text>
      <View style={styles.inputContainer}>
        <Text style={styles.label}>Mobile Number</Text>
        <View style={{flexDirection: 'row', alignItems: 'center'}}>
          <Image source={{uri: 'https://flagcdn.com/w40/bd.png'}} style={styles.flag} />
          <TextInput style={styles.input} keyboardType="numeric" placeholder="+880" autoFocus />
        </View>
      </View>
      <TouchableOpacity 
        style={styles.nextBtn} 
        onPress={() => navigation.navigate('Verification')}
      >
        <Text style={{color: '#fff', fontSize: 20}}>{">"}</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}
// (Styles tương tự Login nhưng tùy biến nút Next hình tròn)
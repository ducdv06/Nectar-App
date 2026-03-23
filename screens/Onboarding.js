import React from 'react';
import { View, Text, StyleSheet, ImageBackground, TouchableOpacity, Image } from 'react-native';

export default function Onboarding({ navigation }) {
  return (
    <ImageBackground source={require('../assets/anhnguoi.jpg')} style={styles.bg}>
      <View style={styles.overlay}>
        <Image source={require('../assets/logo.png')} style={styles.logoWhite} />
        <Text style={styles.title}>Welcome{"\n"}to our store</Text>
        <Text style={styles.subtitle}>Get your groceries in as fast as one hour</Text>
        <TouchableOpacity style={styles.btn} onPress={() => navigation.navigate('SignIn')}>
          <Text style={styles.btnText}>Get Started</Text>
        </TouchableOpacity>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  bg: { flex: 1, justifyContent: 'flex-end' },
  overlay: { padding: 30, alignItems: 'center', backgroundColor: 'rgba(0,0,0,0.1)', paddingBottom: 60 },
  logoWhite: { width: 50, height: 50, marginBottom: 15, tintColor: '#fff' },
  title: { color: '#fff', fontSize: 45, fontWeight: 'bold', textAlign: 'center' },
  subtitle: { color: '#FCFCFC', fontSize: 16, marginVertical: 20, textAlign: 'center', opacity: 0.7 },
  btn: { backgroundColor: '#53B175', width: '100%', padding: 20, borderRadius: 15, alignItems: 'center' },
  btnText: { color: '#fff', fontSize: 18, fontWeight: '600' }
});
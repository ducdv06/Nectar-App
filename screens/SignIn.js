import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, SafeAreaView } from 'react-native';

export default function SignIn({ navigation }) {
  return (
    <SafeAreaView style={styles.container}>
      <Image source={require('../assets/hoa.jpg')} style={styles.topImage} />
      
      <View style={styles.content}>
        <Text style={styles.title}>Get your groceries{"\n"}with nectar</Text>
        
        <TouchableOpacity style={styles.countryPicker} onPress={() => navigation.navigate('Number')}>
          <Image source={{uri: 'https://flagcdn.com/w40/bd.png'}} style={styles.flag} />
          <Text style={styles.phoneCode}>+880</Text>
        </TouchableOpacity>

        <Text style={styles.orText}>Or connect with social media</Text>

        <TouchableOpacity style={[styles.socialBtn, {backgroundColor: '#5383EC'}]}>
          <Text style={styles.socialText}>Continue with Google</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.socialBtn, {backgroundColor: '#4A66AC', marginTop: 15}]}>
          <Text style={styles.socialText}>Continue with Facebook</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  topImage: { width: '100%', height: 300 },
  content: { padding: 25 },
  title: { fontSize: 26, fontWeight: '600', marginBottom: 25 },
  countryPicker: { flexDirection: 'row', alignItems: 'center', borderBottomWidth: 1, borderBottomColor: '#E2E2E2', paddingBottom: 10 },
  flag: { width: 30, height: 20, marginRight: 15 },
  phoneCode: { fontSize: 18 },
  orText: { textAlign: 'center', color: '#828282', marginVertical: 35 },
  socialBtn: { padding: 20, borderRadius: 15, alignItems: 'center' },
  socialText: { color: '#fff', fontSize: 18, fontWeight: '600' }
});
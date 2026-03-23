import React from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView, SafeAreaView } from 'react-native';

export default function Signup({ navigation }) {
  return (
    <SafeAreaView style={{flex: 1, backgroundColor: '#fff'}}>
      <ScrollView contentContainerStyle={{padding: 25}}>
        <Text style={styles.title}>Sign Up</Text>
        <Text style={styles.subtitle}>Enter your credentials to continue</Text>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Username</Text>
          <TextInput style={styles.input} placeholder="Afsar Hossen Shuvo" />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Email</Text>
          <TextInput style={styles.input} placeholder="imshuvo97@gmail.com" />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Password</Text>
          <TextInput style={styles.input} secureTextEntry placeholder="********" />
        </View>

        <Text style={styles.terms}>
          By continuing you agree to our <Text style={styles.greenText}>Terms of Service</Text> and <Text style={styles.greenText}>Privacy Policy</Text>.
        </Text>

        <TouchableOpacity style={styles.btn} onPress={() => navigation.navigate('Login')}>
          <Text style={styles.btnText}>Sign Up</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => navigation.navigate('Login')} style={{marginTop: 20, alignItems: 'center'}}>
          <Text>Already have an account? <Text style={styles.greenText}>Login</Text></Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  title: { fontSize: 26, fontWeight: 'bold', marginTop: 30 },
  subtitle: { color: '#7C7C7C', marginBottom: 30 },
  inputGroup: { marginBottom: 20, borderBottomWidth: 1, borderBottomColor: '#E2E2E2' },
  label: { color: '#7C7C7C' },
  input: { height: 40, fontSize: 16 },
  terms: { color: '#7C7C7C', fontSize: 13, lineHeight: 20 },
  greenText: { color: '#53B175', fontWeight: '600' },
  btn: { backgroundColor: '#53B175', padding: 20, borderRadius: 15, alignItems: 'center', marginTop: 30 },
  btnText: { color: '#fff', fontSize: 18, fontWeight: '600' }
});
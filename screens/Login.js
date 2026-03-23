import React from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, SafeAreaView, ScrollView } from 'react-native';

export default function Login({ navigation }) {
  return (
    <SafeAreaView style={{flex: 1, backgroundColor: '#fff'}}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Logging</Text>
        <Text style={styles.subtitle}>Enter your emails and password</Text>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Email</Text>
          <TextInput style={styles.input} placeholder="imshuvo97@gmail.com" />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Password</Text>
          <TextInput style={styles.input} secureTextEntry={true} placeholder="********" />
        </View>

        <TouchableOpacity style={{alignSelf: 'flex-end'}}>
          <Text style={styles.forgot}>Forgot Password?</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.btn} onPress={() => navigation.navigate('Location')}>
          <Text style={styles.btnText}>Log In</Text>
        </TouchableOpacity>

        <View style={styles.footer}>
          <Text>Don't have an account? </Text>
          <TouchableOpacity onPress={() => navigation.navigate('Signup')}>
            <Text style={{color: '#53B175', fontWeight: 'bold'}}>Signup</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 25 },
  title: { fontSize: 26, fontWeight: 'bold', marginTop: 40 },
  subtitle: { color: '#7C7C7C', marginBottom: 40, marginTop: 10 },
  inputGroup: { marginBottom: 25, borderBottomWidth: 1, borderBottomColor: '#E2E2E2' },
  label: { color: '#7C7C7C', fontSize: 16 },
  input: { height: 40, fontSize: 16, color: '#181725' },
  forgot: { marginVertical: 15, color: '#181725' },
  btn: { backgroundColor: '#53B175', padding: 20, borderRadius: 15, alignItems: 'center', marginTop: 20 },
  btnText: { color: '#fff', fontSize: 18, fontWeight: '600' },
  footer: { flexDirection: 'row', justifyContent: 'center', marginTop: 25 }
});
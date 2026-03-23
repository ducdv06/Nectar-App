import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, SafeAreaView } from 'react-native';

export default function Location({ navigation }) {
  return (
    <SafeAreaView style={styles.container}>
      <TouchableOpacity 
        style={styles.backButton} 
        onPress={() => navigation.goBack()}
      >
        <Text style={{ fontSize: 24 }}>{"<"}</Text> 
      </TouchableOpacity>

      <View style={styles.content}>
        <Image 
          source={require('../assets/bando.png')} // File bản đồ trong assets của bạn
          style={styles.img}
          resizeMode="contain"
        />
        
        <Text style={styles.title}>Select Your Location</Text>
        <Text style={styles.subtitle}>
          Switch on your location to stay in tune with what’s happening in your area
        </Text>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>Your Zone</Text>
          <View style={styles.pickerPlaceholder}>
            <Text>Banasree</Text>
          </View>
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>Your Area</Text>
          <View style={styles.pickerPlaceholder}>
            <Text style={{color: '#7C7C7C'}}>Types of your area</Text>
          </View>
        </View>

        <TouchableOpacity 
          style={styles.btn} 
          onPress={() => navigation.navigate('Login')}
        >
          <Text style={styles.btnText}>Submit</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  backButton: {
    padding: 20,
    marginTop: 20,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: 25,
  },
  img: {
    width: 220,
    height: 170,
    marginBottom: 40,
  },
  title: {
    fontSize: 26,
    fontWeight: '600',
    textAlign: 'center',
    color: '#181725',
  },
  subtitle: {
    fontSize: 16,
    textAlign: 'center',
    color: '#7C7C7C',
    marginTop: 15,
    marginBottom: 40,
  },
  inputContainer: {
    width: '100%',
    borderBottomWidth: 1,
    borderBottomColor: '#E2E2E2',
    marginBottom: 30,
  },
  label: {
    fontSize: 16,
    color: '#7C7C7C',
    marginBottom: 10,
  },
  pickerPlaceholder: {
    height: 40,
    justifyContent: 'center',
  },
  btn: {
    backgroundColor: '#53B175',
    width: '100%',
    padding: 20,
    borderRadius: 15,
    alignItems: 'center',
    marginTop: 20,
  },
  btnText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
});


import React from 'react';
import { SafeAreaView, ScrollView, StyleSheet, Platform, KeyboardAvoidingView } from 'react-native';
import { ContaForm } from './components/ContaForm';

export default function App() {
  return (
    <SafeAreaView style={styles.safeArea}>
        <KeyboardAvoidingView 
            style={styles.container} 
            behavior={Platform.OS === "ios" ? "padding" : "height"}
            keyboardVerticalOffset={Platform.OS === "ios" ? 0 : 20}
        >
            <ScrollView contentContainerStyle={styles.scrollContainer}>
                <ContaForm />
            </ScrollView>
        </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f8f8f8',
  },
  container: {
    flex: 1,
    paddingTop: Platform.OS === 'android' ? 25 : 0,
  },
  scrollContainer: {
    flexGrow: 1,
  },
});
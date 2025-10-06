import React from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import { ContaForm } from '../../components/ContaForm';

export default function Index() {
  return (
    <ScrollView contentContainerStyle={styles.scrollContainer} style={styles.container}>
      <ContaForm />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f8f8f8',
    },
    scrollContainer: {
        flexGrow: 1,
        paddingTop: 50,
    }
});
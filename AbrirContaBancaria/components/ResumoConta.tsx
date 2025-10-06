import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { FormData } from '../types';

interface ResumoProps {
    data: FormData;
}

const formatLimit = (value: number) => Math.round(value).toFixed(2).replace('.', ',');

export const ResumoConta: React.FC<ResumoProps> = ({ data }) => {
  return (
    <View style={styles.resumoContainer}>
      <Text style={styles.resumoTitle}>✅ Conta Aberta com Sucesso!</Text>
      
      <Text style={styles.resumoText}>Nome: <Text style={styles.resumoValue}>{data.nome}</Text></Text>
      <Text style={styles.resumoText}>Idade: <Text style={styles.resumoValue}>{data.idade}</Text></Text>
      <Text style={styles.resumoText}>Sexo: <Text style={styles.resumoValue}>{data.sexo}</Text></Text>
      <Text style={styles.resumoText}>Limite Solicitado: <Text style={styles.resumoValue}>R$ {formatLimit(data.limite)}</Text></Text>
      <Text style={styles.resumoText}>Estudante: <Text style={styles.resumoValue}>{data.estudante ? 'Sim' : 'Não'}</Text></Text>
    </View>
  );
};

const styles = StyleSheet.create({
    resumoContainer: {
        marginTop: 30,
        padding: 20,
        backgroundColor: '#e6f7ff',
        borderRadius: 10,
        borderLeftWidth: 5,
        borderLeftColor: '#007bff',
    },
    resumoTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 15,
        color: '#0056b3',
        textAlign: 'center',
    },
    resumoText: {
        fontSize: 16,
        color: '#333',
        marginBottom: 5,
    },
    resumoValue: {
        fontWeight: 'bold',
        color: '#000',
    }
});
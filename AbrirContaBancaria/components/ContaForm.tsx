// components/ContaForm.tsx

import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Button,
  Switch,
  StyleSheet,
  Alert,
  Platform,
} from 'react-native';
import Slider from '@react-native-community/slider';
import { Picker } from '@react-native-picker/picker'; 
import { FormData, FormErrors } from '../types';
import { ResumoConta } from './ResumoConta';

const initialData: FormData = {
    nome: '',
    idade: '',
    sexo: '',
    limite: 2500,
    estudante: false,
};

const formatLimit = (value: number) => Math.round(value);

export const ContaForm: React.FC = () => {
    const [formData, setFormData] = useState<FormData>(initialData);
    const [errors, setErrors] = useState<FormErrors>({});
    const [contaAberta, setContaAberta] = useState<FormData | null>(null);

    const handleChange = (name: keyof FormData, value: any): void => {
        setFormData(prev => ({ ...prev, [name]: value }));

        const errorKey = name as keyof FormErrors;

        if (errors[errorKey]) {
            setErrors(prev => ({ ...prev, [errorKey]: undefined }));
        }
        setContaAberta(null);
    };

    const validate = (): boolean => {
        let newErrors: FormErrors = {};
        const idadeNum = parseInt(formData.idade);

        if (!formData.nome.trim()) {
            newErrors.nome = 'O nome é obrigatório.';
        }
        
        if (!formData.idade.trim()) {
            newErrors.idade = 'A idade é obrigatória.';
        } else if (isNaN(idadeNum) || idadeNum < 1) {
            newErrors.idade = 'Idade inválida.';
        } else if (idadeNum < 18) {
            newErrors.idade = 'É necessário ter 18 anos ou mais.';
        }
        
        if (!formData.sexo) {
            newErrors.sexo = 'O sexo é obrigatório.';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = () => {
        if (validate()) {
            const limiteFormatado = formatLimit(formData.limite).toFixed(2).replace('.', ',');

            Alert.alert(
                'Sucesso! Conta Aberta',
                `Resumo dos Dados:\n\n` +
                `Nome: ${formData.nome}\n` +
                `Idade: ${formData.idade}\n` +
                `Sexo: ${formData.sexo}\n` +
                `Limite: R$ ${limiteFormatado}\n` +
                `Estudante: ${formData.estudante ? 'Sim' : 'Não'}`
            );
            
            setContaAberta(formData); 
        } else {
            Alert.alert('Erro no Formulário', 'Por favor, preencha os campos obrigatórios e válidos.');
        }
    };

    const hasErrors = (Object.keys(errors) as Array<keyof FormErrors>).some(key => errors[key]);
    
    const isFormReady = 
        formData.nome.trim() !== '' && 
        formData.idade.trim() !== '' && 
        formData.sexo !== '';
        
    const isDisabled = hasErrors || !isFormReady; 

    return (
        <View style={styles.container}>
            <Text style={styles.title}>🏦 Abrir Conta Bancária</Text>

            <Text style={styles.label}>Nome:</Text>
            <TextInput
                style={styles.input}
                placeholder="Seu nome completo"
                value={formData.nome}
                onChangeText={text => handleChange('nome', text)}
            />
            {errors.nome && <Text style={styles.errorText}>{errors.nome}</Text>}

            <Text style={styles.label}>Idade (mínimo 18):</Text>
            <TextInput
                style={styles.input}
                placeholder="Sua idade"
                keyboardType="numeric"
                value={formData.idade}
                onChangeText={text => handleChange('idade', text.replace(/[^0-9]/g, ''))} 
            />
            {errors.idade && <Text style={styles.errorText}>{errors.idade}</Text>}

            <Text style={styles.label}>Sexo:</Text>
            <View style={styles.pickerContainer}>
                <Picker<FormData['sexo']>
                    selectedValue={formData.sexo}
                    onValueChange={(itemValue) => 
                        handleChange('sexo', itemValue as FormData['sexo']) 
                    }
                    style={styles.picker}
                >
                    <Picker.Item label="Selecione..." value="" />
                    <Picker.Item label="Masculino" value="Masculino" />
                    <Picker.Item label="Feminino" value="Feminino" />
                    <Picker.Item label="Outro" value="Outro" />
                </Picker>
            </View>
            {errors.sexo && <Text style={styles.errorText}>{errors.sexo}</Text>}

            <Text style={styles.label}>
                Limite da Conta: 
                <Text style={styles.sliderValue}> R$ {formatLimit(formData.limite).toFixed(2).replace('.', ',')}</Text>
            </Text>
            <Slider
                minimumValue={500}
                maximumValue={10000}
                step={100}
                value={formData.limite}
                onValueChange={(value: number) => handleChange('limite', formatLimit(value))}
                minimumTrackTintColor="#007bff"
                maximumTrackTintColor="#d3d3d3"
                thumbTintColor="#007bff"
            />

            <View style={styles.switchContainer}>
                <Text style={styles.label}>Você é estudante? ({formData.estudante ? 'Sim' : 'Não'})</Text>
                <Switch
                    onValueChange={value => handleChange('estudante', value)}
                    value={formData.estudante}
                    trackColor={{ false: "#767577", true: "#81b0ff" }}
                    thumbColor={formData.estudante ? "#007bff" : "#f4f3f4"}
                />
            </View>
            
            <View style={styles.spacer} />

            <Button
                title="Abrir Conta"
                onPress={handleSubmit}
                disabled={isDisabled} 
                color={isDisabled ? '#6c757d' : '#28a745'}
            />

            {contaAberta && <ResumoConta data={contaAberta} />}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        padding: 20,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 30,
        textAlign: 'center',
        color: '#333',
    },
    label: {
        fontSize: 16,
        fontWeight: '600',
        marginTop: 15,
        marginBottom: 5,
        color: '#555',
    },
    input: {
        borderWidth: 1,
        borderColor: '#ccc',
        padding: 10,
        fontSize: 16,
        borderRadius: 8,
        backgroundColor: '#fff',
    },
    errorText: {
        color: 'red',
        marginBottom: 5,
        fontSize: 12,
    },
    pickerContainer: {
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 8,
        backgroundColor: '#fff',
        height: Platform.OS === 'ios' ? undefined : 50,
        justifyContent: 'center',
    },
    picker: {},
    sliderValue: {
        fontWeight: 'bold',
        color: '#007bff',
    },
    switchContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginTop: 20,
        marginBottom: 20,
        paddingVertical: 10,
        paddingHorizontal: 5,
        backgroundColor: '#fff',
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#eee',
    },
    spacer: {
        height: 20,
    },
});
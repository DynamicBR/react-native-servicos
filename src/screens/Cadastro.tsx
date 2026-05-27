    import React, { useState } from 'react';
    import { 
    View, 
    Text, 
    TextInput, 
    TouchableOpacity, 
    StyleSheet, 
    Alert,
    KeyboardAvoidingView,
    Platform
    } from 'react-native';
    import { useNavigation } from '@react-navigation/native';
    import { criarUsuario } from '../services/database'; // Nossa função do SQLite

    export function Cadastro() {
    const [nome, setNome] = useState('');
    const [email, setEmail] = useState('');
    const [senha, setSenha] = useState('');
    
    const navigation = useNavigation();

    const handleCadastro = async () => {
        if (!nome || !email || !senha) {
        Alert.alert('Atenção', 'Por favor, preencha todos os campos.');
        return;
        }

        // Chama a função que insere no SQLite
        const result = await criarUsuario(nome, email, senha);

        if (result.success) {
        Alert.alert('Sucesso!', 'Conta criada. Você já pode fazer login.', [
            { text: 'OK', onPress: () => navigation.goBack() } // Volta pra tela de Login
        ]);
        } else {
        Alert.alert('Erro', result.error); // Exibe "Email já cadastrado" etc.
        }
    };

    return (
        <KeyboardAvoidingView 
        style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >
        <View style={styles.formContainer}>
            <Text style={styles.title}>Criar Conta</Text>
            <Text style={styles.subtitle}>Preencha seus dados para começar</Text>

            <TextInput
            style={styles.input}
            placeholder="Nome completo"
            autoCapitalize="words"
            value={nome}
            onChangeText={setNome}
            />

            <TextInput
            style={styles.input}
            placeholder="E-mail"
            keyboardType="email-address"
            autoCapitalize="none"
            value={email}
            onChangeText={setEmail}
            />

            <TextInput
            style={styles.input}
            placeholder="Senha"
            secureTextEntry
            value={senha}
            onChangeText={setSenha}
            />

            <TouchableOpacity style={styles.button} onPress={handleCadastro}>
            <Text style={styles.buttonText}>Cadastrar</Text>
            </TouchableOpacity>

            <TouchableOpacity 
            style={styles.linkButton} 
            onPress={() => navigation.goBack()}
            >
            <Text style={styles.linkText}>Já tem uma conta? Faça login.</Text>
            </TouchableOpacity>
        </View>
        </KeyboardAvoidingView>
    );
    }

    // Os estilos são os mesmos da tela de Login para manter a consistência visual!
    const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#F3F4F6', justifyContent: 'center', padding: 24 },
    formContainer: { backgroundColor: '#FFFFFF', padding: 24, borderRadius: 16, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 3 },
    title: { fontSize: 28, fontWeight: 'bold', color: '#1F2937', marginBottom: 8 },
    subtitle: { fontSize: 14, color: '#6B7280', marginBottom: 24 },
    input: { height: 50, backgroundColor: '#F9FAFB', borderWidth: 1, borderColor: '#E5E7EB', borderRadius: 8, paddingHorizontal: 16, marginBottom: 16, fontSize: 16 },
    button: { height: 50, backgroundColor: '#10B981', /* Verde para o botão de cadastro */ borderRadius: 8, justifyContent: 'center', alignItems: 'center', marginTop: 8 },
    buttonText: { color: '#FFFFFF', fontSize: 16, fontWeight: 'bold' },
    linkButton: { marginTop: 20, alignItems: 'center' },
    linkText: { color: '#6B7280', fontSize: 14, fontWeight: '500' },
    });
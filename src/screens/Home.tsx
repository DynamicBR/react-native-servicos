import React from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  SafeAreaView, 
  Platform,
  ScrollView,
  Alert
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { useAuth } from '../contexts/AuthContext';
import { AppStackParamList } from '../routes/app.routes';

// Tipagem da navegação
type HomeNavigationProp = NativeStackNavigationProp<AppStackParamList, 'Home'>;

export function Home() {
  const { usuario, logout } = useAuth();
  const navigation = useNavigation<HomeNavigationProp>();

  // Ação de Logout com confirmação
  const handleLogout = () => {
    Alert.alert('Sair da conta', 'Tem certeza que deseja sair?', [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Sair', style: 'destructive', onPress: logout },
    ]);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        
        {/* --- HEADER --- */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Olá, {usuario?.nome}!</Text>
            <Text style={styles.subtitle}>O que você deseja acessar hoje?</Text>
          </View>
          
          <TouchableOpacity onPress={handleLogout} style={styles.logoutButton}>
            <Text style={styles.logoutIcon}>🚪</Text>
          </TouchableOpacity>
        </View>

        {/* --- GRID DE MÓDULOS --- */}
        <View style={styles.grid}>
          
          {/* Card: Calculadora IMC (Já conectado!) */}
          <TouchableOpacity 
            style={styles.card} 
            activeOpacity={0.7}
            onPress={() => navigation.navigate('IMC')}
          >
            <View style={[styles.iconContainer, { backgroundColor: '#DBEAFE' }]}>
              <Text style={styles.emojiIcon}>⚖️</Text>
            </View>
            <Text style={styles.cardTitle}>Cálculo IMC</Text>
            <Text style={styles.cardDescription}>Saúde e bem-estar</Text>
          </TouchableOpacity>

          {/* Card: Conversor de Moedas (Aguardando integração) */}
          <TouchableOpacity 
            style={styles.card} 
            activeOpacity={0.7}
            onPress={() => Alert.alert('Aviso', 'Módulo de Moedas em breve!')}
          >
            <View style={[styles.iconContainer, { backgroundColor: '#DCFCE7' }]}>
              <Text style={styles.emojiIcon}>💵</Text>
            </View>
            <Text style={styles.cardTitle}>Moedas</Text>
            <Text style={styles.cardDescription}>Conversão em tempo real</Text>
          </TouchableOpacity>

          {/* Card: Sistema Solar (Aguardando integração) */}
          <TouchableOpacity 
            style={styles.card} 
            activeOpacity={0.7}
            onPress={() => Alert.alert('Aviso', 'Módulo Solar em breve!')}
          >
            <View style={[styles.iconContainer, { backgroundColor: '#F3E8FF' }]}>
              <Text style={styles.emojiIcon}>🪐</Text>
            </View>
            <Text style={styles.cardTitle}>Sistema Solar</Text>
            <Text style={styles.cardDescription}>Exploração espacial</Text>
          </TouchableOpacity>

          {/* Card: Pedidos (Aguardando integração) */}
          <TouchableOpacity 
            style={styles.card} 
            activeOpacity={0.7}
            onPress={() => Alert.alert('Aviso', 'Módulo de Pedidos em breve!')}
          >
            <View style={[styles.iconContainer, { backgroundColor: '#FFEDD5' }]}>
              <Text style={styles.emojiIcon}>🍔</Text>
            </View>
            <Text style={styles.cardTitle}>Pedidos</Text>
            <Text style={styles.cardDescription}>Fast food e lanches</Text>
          </TouchableOpacity>

        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

// Estilização focada em UI/UX moderna
const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F9FAFB', // Fundo cinza bem claro
    paddingTop: Platform.OS === 'android' ? 40 : 0, 
  },
  container: {
    padding: 24,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 40,
  },
  greeting: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  subtitle: {
    fontSize: 16,
    color: '#6B7280',
    marginTop: 4,
  },
  logoutButton: {
    padding: 12,
    backgroundColor: '#FEE2E2',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoutIcon: {
    fontSize: 20,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  card: {
    width: '47%', 
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3, 
  },
  iconContainer: {
    width: 56,
    height: 56,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  emojiIcon: {
    fontSize: 28, // Aumentamos a fonte para o emoji ficar do tamanho de um ícone real
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#374151',
    marginBottom: 4,
  },
  cardDescription: {
    fontSize: 12,
    color: '#9CA3AF',
  },
});
import React from 'react';
import { Alert } from 'react-native';
import CalculadoraIMC from '../modulos/imc/App';
import { useAuth } from '../contexts/AuthContext';
import { salvarCalculoIMC } from '../services/database';

export function IMCWrapper() {
  // Pega o usuário logado no App Principal
  const { usuario } = useAuth();

  // Essa função será enviada para dentro do módulo do IMC
  const handleSalvarNoBanco = async (peso: number, altura: number, resultado: number, classificacao: string) => {
    if (usuario) {
      try {
        await salvarCalculoIMC(usuario.id, peso, altura, resultado, classificacao);
        // Opcional: Um feedback visual que o SQLite funcionou
        console.log("Cálculo salvo com sucesso no banco de dados do App Principal!");
      } catch (error) {
        Alert.alert("Erro", "Não foi possível salvar o histórico.");
      }
    }
  };

  // Nós renderizamos o SEU aplicativo independente, passando a nossa função do banco para ele
  return (
    <CalculadoraIMC onCalcular={handleSalvarNoBanco} />
  );
}
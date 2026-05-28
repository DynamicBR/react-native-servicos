import React from 'react';
import { Alert } from 'react-native';

import AppPedidos from '../modulos/pedidos/my-app/App';

import { useAuth } from '../contexts/AuthContext';
import { salvarPedido } from '../services/database';

export function PedidosWrapper() {
  const { usuario } = useAuth();

  const handleSalvarPedido = async (descricao: string, valorTotal: number) => {
    if (usuario) {
      try {
        await salvarPedido(usuario.id, descricao, valorTotal);
        console.log("Pedido salvo com sucesso no banco de dados!");
      } catch (error) {
        Alert.alert("Erro", "Não foi possível salvar o histórico do pedido.");
      }
    }
  };

  return (
    <AppPedidos onFinalizarPedido={handleSalvarPedido} />
  );
}
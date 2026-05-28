import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { Home } from '../screens/Home';
import { IMCWrapper } from '../screens/IMCWrapper';
import { PedidosWrapper } from '../screens/PedidosWrapper';

export type AppStackParamList = {
  Home: undefined;
  IMC: undefined;
  Conversor: undefined;
  SistemaSolar: undefined;
  Pedidos: undefined;
};

const { Navigator, Screen } = createNativeStackNavigator<AppStackParamList>();

export function AppRoutes() {
  return (
    <Navigator screenOptions={{ headerShown: false }}>
      <Screen name="Home" component={Home} />
      <Screen name="IMC" component={IMCWrapper} />
      <Screen name="Pedidos" component={PedidosWrapper} /> {/* Adicione a rota */}
    </Navigator>
  );
}
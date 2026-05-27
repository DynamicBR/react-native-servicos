  import React from 'react';
  import { createNativeStackNavigator } from '@react-navigation/native-stack';

  // Importando as nossas novas telas
  import { Login } from '../screens/Login';
  import { Cadastro } from '../screens/Cadastro';

  export type AuthStackParamList = {
    Login: undefined;
    Cadastro: undefined;
  };

  const { Navigator, Screen } = createNativeStackNavigator<AuthStackParamList>();

  export function AuthRoutes() {
    return (
      <Navigator screenOptions={{ headerShown: false }}>
        <Screen name="Login" component={Login} />
        <Screen name="Cadastro" component={Cadastro} />
      </Navigator>
    );
  }
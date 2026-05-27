import React from 'react';
import { View, ActivityIndicator } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';

import { useAuth } from '../contexts/AuthContext';
import { AuthRoutes } from './auth.routes';
import { AppRoutes } from './app.routes';

export function Router() {
  const { logado, loading } = useAuth();

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#2563EB" />
      </View>
    );
  }

  return (
    <NavigationContainer>
      {logado ? <AppRoutes /> : <AuthRoutes />}
    </NavigationContainer>
  );
}
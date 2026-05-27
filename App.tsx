import React, { useEffect } from 'react';
import { AuthProvider } from './src/contexts/AuthContext';
import { Router } from './src/routes'; // Puxa o index.tsx que criamos no Passo 3
import { initDB } from './src/services/database';

export default function App() {
  useEffect(() => {
    async function prepararBanco() {
      try {
        await initDB();
        console.log("Banco de dados SQLite inicializado com sucesso!");
      } catch (error) {
        console.error("Falha ao inicializar o SQLite:", error);
      }
    }
    prepararBanco();
  }, []);

  return (
    <AuthProvider>
      <Router />
    </AuthProvider>
  );
}
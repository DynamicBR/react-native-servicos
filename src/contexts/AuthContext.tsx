import React, { createContext, useState, useEffect, useContext, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { fazerLogin as loginNoBanco, Usuario } from '../services/database';

// --- INTERFACES DO CONTEXTO ---

interface AuthContextData {
  logado: boolean;
  usuario: Usuario | null;
  loading: boolean;
  login: (email: string, senha: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => Promise<void>;
  atualizarDadosMemoria: (novoNome: string) => Promise<void>;
}

interface AuthProviderProps {
  children: ReactNode; // Tipagem padrão para componentes filhos no React
}

// 1. Criação do Contexto (com as tipagens definidas acima)
const AuthContext = createContext<AuthContextData>({} as AuthContextData);

// 2. Provedor do Contexto
export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [usuario, setUsuario] = useState<Usuario | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    async function carregarSessaoSalva() {
      try {
        const usuarioSalvo = await AsyncStorage.getItem('@SIS_NAV:usuario');
        
        if (usuarioSalvo) {
          setUsuario(JSON.parse(usuarioSalvo) as Usuario);
        }
      } catch (error) {
        console.error("Erro ao carregar sessão:", error);
      } finally {
        setLoading(false);
      }
    }

    carregarSessaoSalva();
  }, []);

  const login = async (email: string, senha: string): Promise<{ success: boolean; error?: string }> => {
    try {
      const dadosUsuario = await loginNoBanco(email, senha);

      if (dadosUsuario) {
        setUsuario(dadosUsuario);
        await AsyncStorage.setItem('@SIS_NAV:usuario', JSON.stringify(dadosUsuario));
        return { success: true };
      } else {
        return { success: false, error: 'E-mail ou senha inválidos.' };
      }
    } catch (error) {
      return { success: false, error: 'Erro ao conectar ao banco de dados.' };
    }
  };

  const logout = async (): Promise<void> => {
    await AsyncStorage.removeItem('@SIS_NAV:usuario');
    setUsuario(null);
  };

  const atualizarDadosMemoria = async (novoNome: string): Promise<void> => {
    if (usuario) {
      const usuarioAtualizado: Usuario = { ...usuario, nome: novoNome };
      setUsuario(usuarioAtualizado);
      await AsyncStorage.setItem('@SIS_NAV:usuario', JSON.stringify(usuarioAtualizado));
    }
  };

  return (
    <AuthContext.Provider value={{ 
      logado: !!usuario, 
      usuario, 
      loading, 
      login, 
      logout,
      atualizarDadosMemoria 
    }}>
      {children}
    </AuthContext.Provider>
  );
};

// 3. Hook personalizado tipado
export function useAuth(): AuthContextData {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth deve ser usado dentro de um AuthProvider');
  }
  return context;
}
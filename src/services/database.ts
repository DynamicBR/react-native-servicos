import * as SQLite from 'expo-sqlite';

// --- INTERFACES (Tipagens das Tabelas) ---

export interface Usuario {
  id: number;
  nome: string;
  email: string;
  senha?: string; // Opcional ao retornar dados para evitar expor a senha atoa
}

export interface HistoricoIMC {
  id: number;
  usuario_id: number;
  peso: number;
  altura: number;
  resultado_imc: number;
  classificacao: string;
  data_calculo?: string; // O SQLite gera automaticamente, então na inserção é opcional
}

export interface HistoricoPedido {
  id: number;
  usuario_id: number;
  descricao_pedido: string;
  valor_total: number;
  data_pedido?: string;
}

// --- CONFIGURAÇÃO DO BANCO ---

const getDBConnection = async (): Promise<SQLite.SQLiteDatabase> => {
  return await SQLite.openDatabaseAsync('app_integrado.db');
};

export const initDB = async (): Promise<void> => {
  const db = await getDBConnection();
  
  await db.execAsync(`PRAGMA foreign_keys = ON;`);
  
  await db.execAsync(`
    CREATE TABLE IF NOT EXISTS usuarios (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nome TEXT NOT NULL,
      email TEXT UNIQUE NOT NULL,
      senha TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS historico_imc (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      usuario_id INTEGER NOT NULL,
      peso REAL,
      altura REAL,
      resultado_imc REAL,
      classificacao TEXT,
      data_calculo DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (usuario_id) REFERENCES usuarios (id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS historico_pedidos (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      usuario_id INTEGER NOT NULL,
      descricao_pedido TEXT,
      valor_total REAL,
      data_pedido DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (usuario_id) REFERENCES usuarios (id) ON DELETE CASCADE
    );
  `);
};

// --- FUNÇÕES DE USUÁRIO ---

export const criarUsuario = async (nome: string, email: string, senha: string): Promise<{ success: boolean; id?: number; error?: string }> => {
  const db = await getDBConnection();
  try {
    const result = await db.runAsync(
      'INSERT INTO usuarios (nome, email, senha) VALUES (?, ?, ?)',
      [nome, email, senha]
    );
    return { success: true, id: result.lastInsertRowId };
  } catch (error) {
    return { success: false, error: 'Email já cadastrado.' };
  }
};

export const fazerLogin = async (email: string, senha: string): Promise<Usuario | null> => {
  const db = await getDBConnection();
  // O TS agora sabe que o retorno será do tipo Usuario ou null
  const user = await db.getFirstAsync<Usuario>(
    'SELECT id, nome, email FROM usuarios WHERE email = ? AND senha = ?',
    [email, senha]
  );
  return user;
};

export const atualizarUsuario = async (id: number, novoNome: string, novaSenha: string): Promise<void> => {
  const db = await getDBConnection();
  await db.runAsync(
    'UPDATE usuarios SET nome = ?, senha = ? WHERE id = ?',
    [novoNome, novaSenha, id]
  );
};

// --- FUNÇÕES DO MÓDULO IMC ---

export const salvarCalculoIMC = async (usuario_id: number, peso: number, altura: number, resultado_imc: number, classificacao: string): Promise<void> => {
  const db = await getDBConnection();
  await db.runAsync(
    'INSERT INTO historico_imc (usuario_id, peso, altura, resultado_imc, classificacao) VALUES (?, ?, ?, ?, ?)',
    [usuario_id, peso, altura, resultado_imc, classificacao]
  );
};

export const listarHistoricoIMC = async (usuario_id: number): Promise<HistoricoIMC[]> => {
  const db = await getDBConnection();
  const historico = await db.getAllAsync<HistoricoIMC>(
    'SELECT * FROM historico_imc WHERE usuario_id = ? ORDER BY data_calculo DESC',
    [usuario_id]
  );
  return historico;
};

// --- FUNÇÕES DO MÓDULO PEDIDOS ---

export const salvarPedido = async (usuario_id: number, descricao_pedido: string, valor_total: number): Promise<void> => {
  const db = await getDBConnection();
  await db.runAsync(
    'INSERT INTO historico_pedidos (usuario_id, descricao_pedido, valor_total) VALUES (?, ?, ?)',
    [usuario_id, descricao_pedido, valor_total]
  );
};

export const listarHistoricoPedidos = async (usuario_id: number): Promise<HistoricoPedido[]> => {
  const db = await getDBConnection();
  const pedidos = await db.getAllAsync<HistoricoPedido>(
    'SELECT * FROM historico_pedidos WHERE usuario_id = ? ORDER BY data_pedido DESC',
    [usuario_id]
  );
  return pedidos;
};
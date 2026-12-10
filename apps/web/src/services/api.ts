const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3333/api';

export async function apiGet<T>(caminho: string): Promise<T> {
  const resposta = await fetch(`${API_URL}${caminho}`);

  if (!resposta.ok) {
    throw new Error(`Erro na requisição (${resposta.status})`);
  }

  return resposta.json() as Promise<T>;
}
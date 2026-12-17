import { pool } from '../config/db.js';

export interface CategoriaDisponivel {
  id: string;
  nome: string;
  slug: string;
  imagem_url: string | null;
  total_pecas: number;
}

export async function listarCategoriasComPecas(): Promise<CategoriaDisponivel[]> {
  const { rows } = await pool.query<CategoriaDisponivel>(`
    SELECT
      c.id,
      c.nome,
      c.slug,
      c.imagem_url,
      COUNT(p.id)::int AS total_pecas
    FROM categorias c
    JOIN pecas p ON p.categoria_id = c.id AND p.ativo = TRUE
    GROUP BY c.id
    ORDER BY c.nome ASC
  `);

  return rows;
}
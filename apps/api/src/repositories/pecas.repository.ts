import { pool } from "../config/db.js";

export interface PecaResumo {
    id: string;
    nome: string;
    codigo_fabricante: string;
    preco: string;
    marca: string;
    categoria: string;
    foto_capa: string | null;
}

export async function listarPecasAtivas(): Promise<PecaResumo[]> {
  const { rows } = await pool.query<PecaResumo>(`
    SELECT
      p.id,
      p.nome,
      p.codigo_fabricante,
      p.preco,
      m.nome AS marca,
      c.nome AS categoria,
      f.url  AS foto_capa
    FROM pecas p
    JOIN marcas m          ON m.id = p.marca_id
    JOIN categorias c      ON c.id = p.categoria_id
    LEFT JOIN peca_fotos f ON f.peca_id = p.id AND f.principal = TRUE
    WHERE p.ativo = TRUE
    ORDER BY p.nome ASC
  `);

  return rows;
}
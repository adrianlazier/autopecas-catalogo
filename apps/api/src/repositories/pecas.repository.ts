import { pool } from "../config/db.js";

export interface PecaResumo {
    id: string;
    nome: string;
    codigo_fabricante: string;
    preco: string;
    marca: string;
    categoria: string;
    foto_capa: string | null;
    tipo_correspondencia?: string | null;
    codigo_equivalente?: string | null;
    marca_equivalente?: string | null;
}

export async function listarPecasAtivas(
  categoriaSlug?: string,
): Promise<PecaResumo[]> {
  const { rows } = await pool.query<PecaResumo>(
    `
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
      AND ($1::text IS NULL OR c.slug = $1)
    ORDER BY p.nome ASC
    `,
    [categoriaSlug ?? null],
  );

  return rows;
}

export async function listarPecasPorVeiculo(
  veiculoId: number,
  ano: number,
  categoriaSlug?: string,
): Promise<PecaResumo[]> {
  const { rows } = await pool.query<PecaResumo>(
    `
    SELECT DISTINCT
      p.id,
      p.nome,
      p.codigo_fabricante,
      p.preco,
      m.nome AS marca,
      c.nome AS categoria,
      f.url  AS foto_capa
    FROM pecas p
    JOIN peca_aplicacoes pa ON pa.peca_id = p.id
    JOIN marcas m           ON m.id = p.marca_id
    JOIN categorias c       ON c.id = p.categoria_id
    LEFT JOIN peca_fotos f  ON f.peca_id = p.id AND f.principal = TRUE
    WHERE p.ativo = TRUE
      AND pa.veiculo_id = $1
      AND $2 BETWEEN pa.ano_inicio AND pa.ano_fim
      AND ($3::text IS NULL OR c.slug = $3)
    ORDER BY categoria ASC, p.preco ASC
    `,
    [veiculoId, ano, categoriaSlug ?? null],
  );

  return rows;
}

export async function buscarPecasPorCodigo(
  codigoNormalizado: string,
): Promise<PecaResumo[]> {
  const { rows } = await pool.query<PecaResumo>(
    `
    SELECT
      p.id,
      p.nome,
      p.codigo_fabricante,
      p.preco,
      m.nome AS marca,
      c.nome AS categoria,
      f.url  AS foto_capa,
      CASE
        WHEN p.codigo_normalizado = $1 THEN 'DIRETA'
        ELSE 'CONVERSAO'
      END AS tipo_correspondencia,
      cc_match.codigo           AS codigo_equivalente,
      cc_match.marca_referencia AS marca_equivalente
    FROM pecas p
    JOIN marcas m          ON m.id = p.marca_id
    JOIN categorias c      ON c.id = p.categoria_id
    LEFT JOIN peca_fotos f ON f.peca_id = p.id AND f.principal = TRUE
    LEFT JOIN LATERAL (
      SELECT cc.codigo, cc.marca_referencia
      FROM codigos_conversao cc
      WHERE cc.peca_id = p.id
        AND cc.codigo_normalizado = $1
      LIMIT 1
    ) cc_match ON TRUE
    WHERE p.ativo = TRUE
      AND (
        p.codigo_normalizado = $1
        OR cc_match.codigo IS NOT NULL
      )
    ORDER BY p.preco ASC
    `,
    [codigoNormalizado],
  );

  return rows;
}
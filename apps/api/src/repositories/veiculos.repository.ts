import { pool } from '../config/db.js';

export interface VeiculoDisponivel {
  id: string;
  marca: string;
  modelo: string;
  motor: string;
  valvulas: string;
  combustivel: string;
  ano_min: number;
  ano_max: number;
}

export async function listarVeiculosComPecas(): Promise<VeiculoDisponivel[]> {
  const { rows } = await pool.query<VeiculoDisponivel>(`
    SELECT
      v.id,
      v.marca,
      v.modelo,
      v.motor,
      v.valvulas,
      v.combustivel,
      MIN(pa.ano_inicio) AS ano_min,
      MAX(pa.ano_fim)    AS ano_max
    FROM veiculos v
    JOIN peca_aplicacoes pa ON pa.veiculo_id = v.id
    JOIN pecas p            ON p.id = pa.peca_id AND p.ativo = TRUE
    GROUP BY v.id
    ORDER BY v.marca ASC, v.modelo ASC, v.motor ASC, v.valvulas ASC
  `);

  return rows;
}
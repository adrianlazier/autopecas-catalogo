import express from 'express';
import cors from 'cors';
import { pool } from './db.js'

const app = express();
const PORT = Number(process.env.PORT) || 3333;

app.use(cors());
app.use(express.json());

app.get('/api/health', async (_req, res) => {
    try {
        const result = await pool.query('SELECT NOW() AS hora_banco');
        res.json({status: 'ok', banco: result.rows[0].hora_banco});
    } catch (error){
        console.error(error);
        res.status(500).json({status: 'erro', mensagem: 'Falha ao conectar no PostgreSQL'});
    }
});

app.get('/api/pecas', async (_req, res) => {
    try {
        const {rows} = await pool.query(`
      SELECT
        p.id,
        p.nome,
        p.codigo_fabricante,
        p.preco,
        m.nome AS marca,
        c.nome AS categoria,
        f.url  AS foto_capa
      FROM pecas p
      JOIN marcas m      ON m.id = p.marca_id
      JOIN categorias c  ON c.id = p.categoria_id
      LEFT JOIN peca_fotos f ON f.peca_id = p.id AND f.principal = TRUE
      WHERE p.ativo = TRUE
      ORDER BY p.nome ASC
    `);
    res.json(rows);
    } catch (error) {
        console.error(error);
        res.status(500).json({erro: 'Erro ao buscar peças'});
    }
});

app.listen(PORT, () => {
    console.log(`API rodando em http://localhost:${PORT}`);
})
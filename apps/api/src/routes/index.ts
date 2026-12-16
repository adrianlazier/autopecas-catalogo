import { Router } from 'express';
import { pool } from '../config/db.js';
import { pecasRoutes } from './pecas.routes.js';
import { veiculosRoutes } from './veiculos.routes.js';

const routes = Router();

routes.get('/health', async (_req, res, next) => {
  try {
    const result = await pool.query('SELECT NOW() AS hora_banco');
    res.json({ status: 'ok', banco: result.rows[0].hora_banco });
  } catch (error) {
    next(error);
  }
});

routes.use('/pecas', pecasRoutes);
routes.use('/veiculos', veiculosRoutes);

export { routes };
import { Router } from 'express';
import * as veiculosController from '../controllers/veiculos.controller.js';

const veiculosRoutes = Router();

veiculosRoutes.get('/', veiculosController.listar);

export { veiculosRoutes };
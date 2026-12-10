import { Router } from 'express';
import * as pecasController from '../controllers/pecas.controller.js';

const pecasRoutes = Router();

pecasRoutes.get('/', pecasController.listar);

export { pecasRoutes };
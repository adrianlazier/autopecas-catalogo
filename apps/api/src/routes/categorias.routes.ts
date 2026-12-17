import { Router } from 'express';
import * as categoriasController from '../controllers/categorias.controller.js';

const categoriasRoutes = Router();

categoriasRoutes.get('/', categoriasController.listar);

export { categoriasRoutes };